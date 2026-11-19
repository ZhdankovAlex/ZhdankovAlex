<div align="center">

# Hi, I'm Alex 👋

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=3B82F6&center=true&vCenter=true&width=640&lines=Senior+Backend+Engineer;Python+%C2%B7+PostgreSQL+%C2%B7+Distributed+systems;LLM+%2F+RAG+%C2%B7+AI-assisted+engineering" alt="Senior Backend Engineer · Python · PostgreSQL · Distributed systems · LLM / RAG" />

<sub><em>6 years of Python and PostgreSQL in banking and enterprise software.<br/>
I like systems that survive restarts, outages and bad networks — and numbers that prove it.</em></sub>

<sub>📍 Novi Sad, Serbia (CET)</sub>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/alex-zhdankov)
[![dev.to](https://img.shields.io/badge/dev.to-0A0A0A?style=for-the-badge&logo=devdotto&logoColor=white)](https://dev.to/alex_zhdankov)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/Zhdankov_Alex)

</div>

---

## 🚀 What I've built

| | Result |
|---|---|
| ⚙️ **Control-plane / agent platform for PostgreSQL** | deployment time **2 hours → 10 minutes** |
| 🔎 **RAG assistant retrieval layer** with measured quality | hit@1 **46% → 79%** |
| ⚡ **Dashboard performance** — no more N+1, aggregation moved into PostgreSQL | load time **2 s → 300 ms** |
| 🛟 **Durable metrics buffer** (SQLite, at-least-once delivery) | survives **33 days** of control-plane outage |
| 🖥️ **Real-time psql terminal in the browser** (WebSocket, Redis Streams) | incident investigation **~1 hour → 15 minutes** |
| 🧬 **INT32 → INT64 primary key migration** on a multi-terabyte production database | **zero downtime** |

---

## 🛠️ Open source

<table>
<tr>
<td width="33%" valign="top">
<a href="https://github.com/ZhdankovAlex/job_hunter"><img src="https://raw.githubusercontent.com/ZhdankovAlex/job_hunter/main/docs/img/pipeline.png" alt="job_hunter: vacancy pipeline" /></a>
<br/><b><a href="https://github.com/ZhdankovAlex/job_hunter">💼 job_hunter</a></b>
<br/><sub>Self-hosted job search assistant with a local web UI. Collects vacancies from ATS boards and aggregators, ranks them against your CV, tracks applications from Gmail (read-only) and builds a tailored CV and cover letter.</sub>
</td>
<td width="33%" valign="top">
<a href="https://github.com/ZhdankovAlex/rag-from-scratch"><img src="https://raw.githubusercontent.com/ZhdankovAlex/rag-from-scratch/HEAD/assets/ask.png" alt="rag-from-scratch: an answer with a source link" /></a>
<br/><b><a href="https://github.com/ZhdankovAlex/rag-from-scratch">📖 rag-from-scratch</a></b>
<br/><sub>RAG over technical docs without frameworks: structure-aware chunking, multilingual-e5, incremental ChromaDB index, local LLM (Ollama) with citations. Retrieval eval on a held-out set: hit@3 100%, MRR 0.89.</sub>
</td>
<td width="33%" valign="top">
<a href="https://github.com/ZhdankovAlex/web-psql"><img src="https://raw.githubusercontent.com/ZhdankovAlex/web-psql/HEAD/assets/terminal.png" alt="web-psql: psql terminal in the browser" /></a>
<br/><b><a href="https://github.com/ZhdankovAlex/web-psql">🐘 web-psql</a></b>
<br/><sub>PostgreSQL sandbox in the browser: a real psql in a pseudo-terminal over WebSocket and Redis Streams. Every tab gets its own copy of the demo database in ~50 ms. CI runs tests against the full Docker Compose stack.</sub>
</td>
</tr>
</table>

---

## ✍️ Writing

<sub>Postgres internals, reliability and distributed systems — from production experience.</sub>

<table>
<tr>
<td width="33%" valign="top">
<a href="https://dev.to/alex_zhdankov/the-hidden-complexity-of-postgresql-logical-replication-23ml"><img src="https://dev-to-uploads.s3.us-east-2.amazonaws.com/uploads/articles/15tqfpxz2ubr2us7rrru.png" alt="PostgreSQL Logical Replication" /></a>
<br/><b>The Hidden Complexity of PostgreSQL Logical Replication</b>
<br/><sub>7 min · postgres · distributed systems</sub>
</td>
<td width="33%" valign="top">
<a href="https://dev.to/alex_zhdankov/we-built-a-real-psql-terminal-in-the-browser-heres-what-made-it-unexpectedly-hard-57a1"><img src="https://dev-to-uploads.s3.amazonaws.com/uploads/articles/oqr6zpr0ge6hokvawhxq.png" alt="psql terminal in the browser" /></a>
<br/><b>We built a real psql terminal in the browser</b>
<br/><sub>5 min · websockets · redis · <a href="https://github.com/ZhdankovAlex/web-psql">repo</a></sub>
</td>
<td width="33%" valign="top">
<a href="https://dev.to/alex_zhdankov/why-we-built-a-durable-task-runtime-without-a-broker-580o"><img src="https://dev-to-uploads.s3.amazonaws.com/uploads/articles/1mulltjxbcwh3t3cko46.png" alt="Durable task runtime" /></a>
<br/><b>Why we built a durable task runtime without a broker</b>
<br/><sub>4 min · python · postgres</sub>
</td>
</tr>
</table>

<sub>More: <a href="https://dev.to/alex_zhdankov/sqlite-as-an-offline-metrics-buffer-in-a-monitoring-agent-5c3k">SQLite as an offline metrics buffer in a monitoring agent</a> · <a href="https://dev.to/alex_zhdankov/why-your-ssh-scripts-will-fail-in-production-4cb8">Why your SSH scripts will fail in production</a> · <a href="https://dev.to/alex_zhdankov">all posts →</a></sub>

---

## 🧰 What I work with

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-D71F00?style=flat-square&logo=sqlalchemy&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-FF4438?style=flat-square&logo=redis&logoColor=white)
![Kafka](https://img.shields.io/badge/Kafka-231F20?style=flat-square&logo=apachekafka&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?style=flat-square&logo=rabbitmq&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude_Code-D97757?style=flat-square&logo=anthropic&logoColor=white)
