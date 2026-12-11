# PRISM

**Plan trips with your group, not a broker.**

PRISM is a WhatsApp-like group trip planner. Everyone adds a simple shell plan, PRISM merges the overlaps into polls, shows what is still unplanned, and keeps hotels, transport, money splits and bills in one place.

> Three cities for v1: **Mumbai, Goa, Chennai**. Hotels only. No MCP in v1.

## Project docs

- [Full project plan](plan.md) — product, modules, stack, team split, milestones
- [Frontend wiring](docs/frontend-wiring.md) — how to connect the mock UI to an API later
- [Legacy simple plan](plan-simple.md) — pre-pivot notes, kept for history
- [Build cycle template](docs/MIC_AIML_Build_Cycle_Project_Template.pdf)

## Branch workflow

- `main` — stable only; merge a working version here.
- `development` — integration branch; all feature PRs target this branch.
- Feature branches — one per task, open a PR into `development`.

## Quick start

### Frontend

The frontend is mock-only right now.

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -e ".[dev]"
uvicorn app.main:app --reload
pytest
```

### Docker

```bash
docker compose up --build
```

## Stack

Next.js + TypeScript + Tailwind · FastAPI · Postgres + Redis · WebSocket · MapLibre + OSRM · LightGBM/XGBoost · OR-Tools · sentence-transformers · Tesseract/PaddleOCR + VLM · Docker Compose.

## Team

**Project Leads:** Ishan Mani Singh & Daksh Sablok

| Pod | Lead | Modules |
|---|---|---|
| Plan Pod | Ishan | M1 Groups + Chat, M4 Tool/Intent Router, M6 Chat UI, M3 50% |
| Together Pod | Daksh | M2 Plans + Merge, M5 Ranking + OCR, M7 Planning + Money UI, M3 50% |

M3 (Data & Platform) is shared 50/50.

## Status

Frontend mock scaffold is browsable. Backend has a FastAPI scaffold with health and in-memory mock endpoints. Postgres, Redis, auth and live provider data are not wired yet.

## Repo layout

```text
frontend/          Next.js mock-first app
backend/           FastAPI app and tests
ai/                router, tools, ranking, RAG, OCR, evals
data/              city packs, ingestion, synthetic data
docs/              ADRs, wiring notes, build-cycle docs
infra/             Docker, CI, deployment
plan.md            full project plan
```

---

Part of the [MIC AIML Build Cycle 2026-27](https://github.com/MIC-AIML-Build-Cycle-2026-27), the AIML Department's project cycle at Microsoft Innovation Club.
