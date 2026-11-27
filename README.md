# StrataIQ – Enterprise AI Intelligence & Operations Platform

> **Connect knowledge. Orchestrate intelligence. Automate operations.**

StrataIQ is a production-grade, multi-tenant enterprise AI SaaS platform combining **Advanced RAG**, **LangGraph Multi-Agent Orchestration**, **Model Context Protocol (MCP)**, **Visual Workflow Automation**, **Natural-Language-to-SQL Analytics**, and **Enterprise Security & Observability**.

## Repository Structure

```text
strataiq/
├── blueprint-ui/       # Interactive Project Blueprint, Roadmap & Architecture Reference UI (Netlify-ready)
├── backend/            # Planned: FastAPI, SQLAlchemy 2.x, LangGraph, RAG, Celery
├── frontend/           # Planned: Enterprise SaaS React + TypeScript application
├── mcp-servers/        # Planned: Custom MCP servers (PostgreSQL, HR, Documents, Notifications)
├── infrastructure/     # Planned: Docker, AWS (ECS/RDS/S3), Nginx, OpenTelemetry/Langfuse
└── docs/               # Planned: Architecture, Database ER, API, Security & Deployment docs
```

## Quick Start: Project Blueprint & Reference UI

The `blueprint-ui/` app provides a complete interactive reference of all **9 Development Phases**, **10 Core Modules**, **Use Cases**, **Recommended Tech Stack**, **Database Schema**, **API Endpoints**, **Security Controls**, and **Acceptance Criteria**—with an interactive progress tracker persisted in `localStorage`.

```bash
cd blueprint-ui
npm install
npm run dev
```

### Build & Host on Netlify

This repository includes a root [`netlify.toml`](./netlify.toml) configured to build and deploy `blueprint-ui/` automatically:

- **Base directory:** `blueprint-ui`
- **Build command:** `npm run build`
- **Publish directory:** `dist`
