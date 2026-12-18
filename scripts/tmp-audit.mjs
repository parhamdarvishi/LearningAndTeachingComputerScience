import fs from 'node:fs';
import path from 'node:path';

const FOLDERS = [
  'Ado.net', 'Architecture', 'ASP.net Core gRPC', 'Async-Thread-Parallel-MultiTasking',
  'Clean Architecture', 'CSharp', 'Database', 'Dependancy Injection', 'Domain Driven Design',
  'DotnetNet Aspire', 'Entity Framework', 'Golang', 'GraphQl', 'Http Client', 'Linux',
  'Microservice', 'Modular Monolith', 'RabbitMq', 'Redis', 'Regex',
  'REST API with ASP.NET Core', 'System Design',
];

const ROOT = process.cwd();

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const q = path.join(dir, e.name);
    if (e.isDirectory()) walk(q, out);
    else if (/\.md$/i.test(e.name)) out.push(q);
  }
  return out;
}

let totalChars = 0, totalWords = 0, totalFiles = 0;
let sample = [];
for (const f of FOLDERS) {
  for (const file of walk(path.join(ROOT, f))) {
    if (/00 - Index|style.?snippet/i.test(path.basename(file))) continue;
    totalFiles++;
    const t = fs.readFileSync(file, 'utf8');
    totalChars += t.length;
    totalWords += t.split(/\s+/).length;
    if (sample.length < 3) sample.push([path.relative(ROOT, file), t.length, t.split(/\s+/).length]);
  }
}
console.log('files', totalFiles, 'chars', totalChars, 'words', totalWords);
console.log(sample.map((s) => s.join(' | ')).join('\n'));
