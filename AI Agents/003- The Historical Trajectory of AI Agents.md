---
title: The Historical Trajectory of AI Agents
chapter: 3
section: Foundations
tags:
  - ai-agents
  - agents
  - foundations
  - history
created: 2026-12-20
---

> [!abstract] Chapter 03 — Foundations
> From the **Dartmouth Conference (1956)** to the current **AI Agent Renaissance** — the lineage of autonomous artificial entities through the history of computer science.

# 03 — The Historical Trajectory of AI Agents

To fully appreciate the revolutionary nature of contemporary AI Agents, it is a good idea to trace their lineage through the annals of computer science. The concept of autonomous artificial entities has roots stretching back to the nascent days of AI research.

Figure 1.1 is a timeline illustrating the major milestones in AI development, from the Dartmouth Conference to the present AI renaissance:

![[AI Agents/Images/AIAgentHistory.png]]

## The Dartmouth Conference of 1956

The “AI” terminology first appeared in the Dartmouth College’s conference in 1956 which was organized by John McCarthy, Marvin Minsky, Nathaniel Rochester, and Claude Shannon, and a proposal was published during the conference (McCarthy et al., 2006).

The proposal aimed to explore the potential of making machines simulate aspects of human intelligence. They proposed that a 2-month, ten-man study be carried out during the summer of 1956 at Dartmouth College to investigate various aspects of AI, including neural networks, theory of computation, and learning. The goal was to make significant advances in understanding and simulating intelligent behavior in machines.

The Dartmouth proposal did not achieve wider influence beyond academia initially due to several factors: technical limitations of the era, limited public and industrial understanding of AI, a mismatch between ambitious expectations and actual capabilities, and a primary focus on theoretical research rather than practical applications. Despite these challenges, the foundational ideas and research it inspired have profoundly influenced the development and growth of AI, leading to significant advancements and practical applications in later years.

## 1970s–1980s: The rise of expert systems

This period saw the development of AI systems that could replicate the decision-making ability of human experts in specific domains.

**MYCIN**, developed at Stanford University in the early 1970s, was one of the most famous expert systems (Shortliffe, 2012). It was designed to identify bacteria causing severe infections and recommend antibiotics.

The concept of “agents” began to take shape, with researchers exploring ideas of autonomous software entities. Notably, Carl Hewitt’s **Actor Model** (Hewitt et al., 1973) proposed a universal model of concurrent computation. The paper proposed that all components of an AI system act as actors—active, message-passing agents that communicate with one another. By unifying data structures, functions, processes, and databases under this single paradigm, formalism emphasizes the inseparability of control and data flow. It avoids presupposing specific primitive structures, aiming to provide a more flexible, efficient, and uniform way of designing AI systems. The authors argue that this approach offers advantages in terms of foundational clarity, educational benefits, enhanced modularity, and system uniformity, potentially simplifying the development and understanding of complex AI systems while representing a significant shift in AI architectural thinking. We can see that some modern designs of AI Agent have some similar approaches such as Microsoft AutoGen and Langchain’s Langgraph.

## 1990s: The emergence of intelligent agents

This decade saw the concept of software agents gain prominence, particularly with the growth of the Internet.

**Pattie Maes** at MIT Media Lab was a pioneer in the field of software agents. Her work on autonomous agents that could act on behalf of users was influential (Encarnacao & Rabaey, 2013, 30–40).

One of Maes’ key innovations was the development of interface agents that could mediate between users and computer applications, helping to simplify complex tasks and personalize user experiences. Her work also contributed to the development of collaborative filtering techniques, which became fundamental to recommendation systems used widely today in e-commerce and content platforms.

Maes applied principles from artificial life to create self-organizing systems of agents, exploring how complex behaviors could emerge from simple rules. She researched how networks of agents could share information and learn from each other, laying groundwork for social recommendation systems. Her work significantly influenced the field of human-computer interaction, proposing new paradigms for how users could interact with increasingly intelligent and autonomous software systems.

The practical applications of Maes’ theories extended to e-commerce, where she developed systems that could assist users in finding products and making purchasing decisions. The impact of her work went beyond academic circles, influencing the development of personalized web experiences, intelligent user interfaces, and recommendation systems. Many of the concepts she pioneered have become integral to modern digital experiences, from smartphone assistants to online shopping platforms.

## 2000s: The integration of machine learning

This period saw significant advancements in machine learning techniques being incorporated into agent architectures.

Reinforcement learning, a type of machine learning where an agent learns to make decisions by taking actions in an environment to maximize a reward, gained prominence. The publication of “**Reinforcement Learning: An Introduction**” by Richard S. Sutton and Andrew G. Barto in 1998 (with a second edition in 2018) was influential in this field.

The concept of “embodied agents” or virtual assistants started to gain traction. Projects like the DARPA-funded **CALO** (Cognitive Assistant that Learns and Organizes) laid the groundwork for later virtual assistants like Siri (Myers, 2007).

## 2010s–present: The AI Agent Renaissance

This current era has seen unprecedented advancements in AI capabilities, particularly in language understanding and generation.

Breakthroughs in deep learning, particularly the development of convolutional neural networks (CNNs) and recurrent neural networks (RNNs), have dramatically enhanced the capabilities of AI Agents. The success of deep learning in image recognition tasks, exemplified by the performance of **AlexNet** in the 2012 ImageNet competition, marked a turning point (Krizhevsky et al., 2012).

The advent of large language models and transformer architectures has enabled agents with unprecedented language understanding and generation abilities. The introduction of the transformer architecture in the paper “**Attention Is All You Need**” by Vaswani et al. in 2017 was a pivotal moment (Vaswani & Shazeer, 2017).

Recent large language models like **GPT-4**, **Claud 3**, and **Gemini** and their successors have pushed the boundaries of what’s possible in natural language processing and generation.

### OpenAI’s AGI levels

OpenAI’s framework (Metz & Mochizuki, 1974) for classifying progress toward artificial general intelligence (AGI) outlines five distinct levels, illustrating the evolution of AI Agents from narrow task-specific applications to highly autonomous systems with general intelligence:

| Level | Capability |
| :---: | ---------- |
| **1** | Chatbots like ChatGPT operate within predefined scopes |
| **2** | AI can solve complex problems comparable to those tackled by Ph.D. holders |
| **3** | AI gains the ability to act autonomously on behalf of users across various contexts — *OpenAI considers this level to represent true AI agency* |
| **4** | AI demonstrates creative capabilities, generating original ideas and innovations independently |
| **5** | AI Agents achieve organizational-scale functionality, managing complex workflows and making strategic decisions autonomously |

The journey begins at Level 1, where current chatbots like ChatGPT operate within predefined scopes, and progresses through Level 2, where AI can solve complex problems comparable to those tackled by Ph.D. holders. As AI Agents evolve, they reach Level 3, gaining the ability to act autonomously on behalf of users across various contexts; notably, OpenAI considers this level to represent true AI agency. The progression continues to Level 4, where AI demonstrates creative capabilities, generating original ideas and innovations independently. Finally, at Level 5, AI Agents achieve organizational-scale functionality, managing complex workflows and making strategic decisions autonomously.

> [!info] A roadmap of AI Agent evolution
> This framework provides a roadmap for understanding the potential trajectory of AI Agent evolution, showcasing how these systems may eventually surpass human capabilities in numerous domains. As AI researchers and developers work toward these milestones, each level represents a significant leap in the cognitive and functional abilities of AI Agents, potentially reshaping the landscape of human-AI interaction and the role of artificial intelligence in society.

Next, the different archetypes of agents: [[004- Taxonomy of AI Agents]].

---

**Prev:** [[002- Defining AI Agent]] · **Next:** [[004- Taxonomy of AI Agents]] · **Index:** [[00 - Index]]

#ai-agents/foundations/history