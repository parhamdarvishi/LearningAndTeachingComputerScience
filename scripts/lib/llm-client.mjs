/**
 * llm-client.mjs — minimal, dependency-free OpenAI-compatible chat client.
 *
 * Works with OpenAI, Azure OpenAI (via base URL), OpenRouter, Groq, Together,
 * Ollama (http://localhost:11434/v1) and any other /chat/completions endpoint.
 *
 * Configuration (environment variables — see .env.example):
 *   LLM_API_KEY        required (never sent to the browser: this file is Node-only)
 *   LLM_BASE_URL       default https://api.openai.com/v1
 *   LLM_MODEL          default gpt-4o-mini
 *   LLM_TEMPERATURE    default 0.2
 *   LLM_TIMEOUT_MS     default 120000
 *   LLM_MAX_RETRIES    default 2
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './i18n-config.mjs';

/** Load `.env` into process.env without overwriting existing variables. */
export function loadEnvFile(file = path.join(ROOT, '.env')) {
  if (!fs.existsSync(file)) return;
  const text = fs.readFileSync(file, 'utf8');
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}

export function llmConfig() {
  loadEnvFile();
  return {
    apiKey: process.env.LLM_API_KEY || '',
    baseUrl: (process.env.LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, ''),
    model: process.env.LLM_MODEL || 'gpt-4o-mini',
    temperature: Number(process.env.LLM_TEMPERATURE ?? 0.2),
    timeoutMs: Number(process.env.LLM_TIMEOUT_MS ?? 120000),
    maxRetries: Number(process.env.LLM_MAX_RETRIES ?? 2),
  };
}

/** Small structured logger shared by all CLI scripts. */
export const log = {
  info: (...a) => console.log(...a),
  ok: (...a) => console.log('✓', ...a),
  warn: (...a) => console.warn('!', ...a),
  error: (...a) => console.error('✗', ...a),
};

/**
 * Call the chat completions endpoint.
 * @param {{ system: string, user: string, config?: ReturnType<typeof llmConfig> }} args
 * @returns {Promise<string>} assistant message content
 */
export async function chat({ system, user, config = llmConfig() }) {
  if (!config.apiKey && !/localhost|127\.0\.0\.1/.test(config.baseUrl)) {
    throw new Error(
      'LLM_API_KEY is not set. Copy .env.example to .env and set LLM_API_KEY (or export it in the shell).'
    );
  }
  const url = `${config.baseUrl}/chat/completions`;
  const body = {
    model: config.model,
    temperature: config.temperature,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
  };

  let lastError;
  for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), config.timeoutMs);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const text = await res.text();
      if (!res.ok) {
        // Retry on rate limits and transient server errors only.
        const retryable = res.status === 429 || res.status >= 500;
        const err = new Error(`LLM request failed (${res.status} ${res.statusText}): ${text.slice(0, 500)}`);
        err.retryable = retryable;
        throw err;
      }
      let json;
      try {
        json = JSON.parse(text);
      } catch {
        throw new Error(`LLM response was not JSON: ${text.slice(0, 300)}`);
      }
      const content = json?.choices?.[0]?.message?.content;
      if (typeof content !== 'string') {
        throw new Error(`Unexpected LLM response shape: ${text.slice(0, 300)}`);
      }
      return content;
    } catch (err) {
      lastError = err;
      const retryable = err?.retryable !== false && !(err?.name === 'AbortError');
      if (attempt < config.maxRetries && retryable) {
        const wait = 1000 * 2 ** attempt;
        log.warn(`LLM request error (${err.message}); retrying in ${wait} ms [${attempt + 1}/${config.maxRetries}]`);
        await new Promise((r) => setTimeout(r, wait));
        continue;
      }
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}
