# PRISM — Group Trip Planning, Without the Broker

PRISM is a WhatsApp-like group app where friends plan a trip together. It replaces the broker who charges a markup and hides the real options. The group keeps control, sees the gaps, and gets direct links to hotels, transport and local options.

**Cities for now:** Mumbai, Goa, Chennai.
**Stay type for now:** hotels only.
**Transport:** flights, trains, buses, cabs, local.
**Maps:** yes, for visualisation and routes.

---

## 1. Product

### Problem
- Trip brokers package everything, add roughly 25% margin, and hide the real prices.
- Group decisions happen in scattered chats, calls and spreadsheets.
- People do not know what is booked, what is still open, and who paid what.

### Solution
- One group chat per trip.
- Every member makes a rough shell plan.
- PRISM merges the plans, shows overlaps, and runs polls.
- The group then plans the open gaps together in a second chat branch.
- Money splitting and payment proof live in the same group.

### Non-goals
- No final hotel or restaurant booking in v1.
- No payment processing in v1. Only ledger and proof.
- No SMS scraping.
- No MCP in v1.
- No more than 3 cities until the data pipeline is stable.

### Product principles
- The chat is the product.
- Options are visible, not hidden.
- Every gap stays visible until the group decides.
- Manual commands and AI should do the same things.
- AI suggests; rules and data verify.

---

## 2. Core flow

### Phase 0 — Create the group
- User creates a group, adds dates and destination city.
- Invite link adds members.
- Each member gets a display name and a role.

### Phase 1 — Individual shell plans
- Each member adds nodes: spots, markets, monuments, workplaces, important stops.
- They pick dates and travel windows.
- PRISM suggests transport and hotel areas based on the nodes and dates.
- The plan is intentionally incomplete. Gaps stay visible.
- A member can finish or skip and depend on others.

### Merge
- The system merges the shell plans into one trip.
- It does not rank people. It combines their nodes and detects overlaps.
- Overlaps appear at the top of the group chat as polls.
- Polls have a skip option.
- After overlaps are resolved, the trip moves to Phase 2.

### Phase 2 — Planning branch
- A new branch chat opens under the group, like a Discord thread.
- The right sidebar has three sections:
  - **Planned**
  - **Planning**
  - **Unplanned**
- `#discuss` lists open gaps by day and category. Pick one to start a discussion.
- Multiple topics can be in **Planning** at the same time.
- `#show options for` shows current planning topics.
- Polls can be pinned and decided later.
- Each poll has a skip button.
- Options show approximate price and sort by:
  - Cheapest
  - Recommended
  - Nearest to selected hotel / airport / bus stop
- Connected topics pop up so the group can discuss them together.
- `@ai` can pull up a topic or answer a question.
- The merged plan appears as small green/yellow/red status dots in the right sidebar.
- Clicking the group name opens the detailed plan over the chat.

### Money
- Add an expense, split it, attach proof, mark paid, accept payment.
- `#create split` creates an expense.
- `#pay for` records a payment with an attachment.
- Bill photos use OCR + VLM, then ask the user to confirm before creating the split.
- Detailed balances and dues open from the same group menu as the plan.

---

## 3. Feature modules and tech stack

| Module | What it does | Tech stack |
|---|---|---|
| **Group + chat** | Group list, messages, mentions, attachments, realtime | Next.js, TypeScript, WebSocket, FastAPI, Postgres, Redis pub/sub |
| **Shell plan** | Add nodes, dates, travel windows, gaps | Next.js, dnd-kit, Postgres, Pydantic |
| **Merge engine** | Combine plans, detect overlaps, order conflicts | Python, OR-Tools, Postgres, WebSocket |
| **Planning board** | Planned / Planning / Unplanned, topic cards, status dots | Next.js, Postgres, WebSocket |
| **Options + polls** | Cheapest / Recommended / Nearest, skip, pin, vote | Postgres polls, LightGBM ranking, provider deep links |
| **Map + routes** | City map, node markers, route lines, travel time | MapLibre GL JS, OSRM, OpenStreetMap tiles |
| **AI command router** | `#commands` and `@ai` tool calling | FastAPI tool registry, LLM API, Pydantic, intent router |
| **RAG** | City guide answers with citations | sentence-transformers, Postgres JSONB, NumPy cosine |
| **Hotel options** | Hotel list, price bands, area fit, deep links | Curated Postgres data, ranking model, partner/deep links |
| **Transport options** | Flights, trains, buses, cabs, local estimates | Provider adapters, static fare rules, OSRM distance, deep links |
| **Money split** | Ledger, shares, balances, settle, proof | Postgres ledger, signed uploads, R2/Supabase |
| **Bill OCR + VLM** | Bill photo to line items, user confirmation | Tesseract/PaddleOCR, VLM (GPT-4o-mini vision / Claude), Pydantic |
| **City data** | Spots, markets, monuments, hotels, provenance | Playwright, BeautifulSoup, pandas, Postgres |
| **Auth + invites** | Users, groups, roles, invite links | JWT, invite tokens, RBAC |
| **Ops** | Run, test, deploy, demo | Docker Compose, GitHub Actions, pytest, Playwright |

---

## 4. Commands and AI

Two input modes share one tool registry:

1. **Manual command** — `#discuss`, `#show options for`, `#pay for`, `#create split`.
2. **AI mode** — `@ai ...` lets the LLM choose the same tools.

| Command | What it does |
|---|---|
| `#discuss` | Pick an open gap and start planning it |
| `#show options for` | List current planning topics |
| `#pay for` | Record a payment with proof |
| `#create split` | Create an expense split |
| `@ai` | Natural-language request; LLM routes to tools |

**Tool router:** parses the command or asks the LLM for a tool call, validates the arguments, checks permissions, then calls the same service layer.

**Guardrails:**
- Tool allowlist.
- Pydantic input/output schemas.
- Confirmation before writes.
- LLM output validation.
- Rate limits and cost budget.

---

## 5. Data model

| Entity | Key fields |
|---|---|
| `users` | id, name, email/phone, created_at |
| `groups` | id, name, city_id, start_date, end_date, created_by |
| `group_members` | group_id, user_id, role |
| `invites` | token, group_id, expires_at |
| `messages` | id, group_id, thread_id, sender_id, type, body, metadata |
| `threads` | id, group_id, title, topic_id, status |
| `shell_plans` | id, group_id, user_id, status |
| `plan_nodes` | id, shell_plan_id, city_id, name, lat, lng, day, start_time, end_time, category |
| `plan_gaps` | id, shell_plan_id, day, category, status |
| `merged_plans` | id, group_id, version, status |
| `plan_items` | id, merged_plan_id, day, node_id, transport_option_id, hotel_option_id, status |
| `topics` | id, group_id, title, day, category, status |
| `polls` | id, group_id, topic_id, title, status, pinned |
| `poll_options` | id, poll_id, label, price, provider_url, metadata |
| `poll_votes` | poll_id, user_id, option_id, skipped |
| `expenses` | id, group_id, title, amount, currency, paid_by, created_at |
| `expense_shares` | expense_id, user_id, amount, status |
| `settlements` | id, group_id, from_user, to_user, amount, proof_url, status |
| `attachments` | id, owner_id, group_id, type, url, metadata |
| `cities` | id, name, state, lat, lng |
| `spots` | id, city_id, name, category, lat, lng, price_band, source_id |
| `hotels` | id, city_id, name, area, price_band, rating, provider_url |
| `transport_options` | id, mode, from_city, to_city, provider, price, duration, metadata |
| `events` | id, group_id, type, payload, created_at |

---

## 6. AI/ML

| Part | Use | Tech |
|---|---|---|
| **Intent router** | Decide between command action and chat | Rules + LLM tool calling |
| **Tool router** | Validate and execute tools | FastAPI tool registry, Pydantic |
| **Ranking** | Cheapest / recommended / nearest ordering | LightGBM / XGBoost, hand-weighted baseline |
| **Merge** | Feasibility and conflict ordering | OR-Tools CP-SAT, rules |
| **RAG** | City answers with citations | sentence-transformers, Postgres JSONB, NumPy cosine |
| **OCR** | Bill text extraction | Tesseract or PaddleOCR |
| **VLM** | Check OCR and bill line items | GPT-4o-mini vision / Claude |
| **LLM** | Chat understanding, tool calls, summaries | Small hosted model or local Llama 3.1 8B |
| **Evals** | Ranking, merge, router, OCR accuracy | Offline scripts, JSON reports |

**Rule:** the LLM proposes; the tool, data, and optimizer verify.

---

## 7. Data strategy

### Cities
- Mumbai, Goa, Chennai only.
- Spots, markets, monuments, hotels and local fares are curated by us.
- Sources: OSM Overpass, Wikivoyage, official tourism sites, manual review.
- Every fact has a source and a last-checked date.

### Hotels
- Curated hotel list with area, price band, rating and provider deep link.
- No live availability in v1.
- Use partner APIs later if they are available.

### Maps
- MapLibre + OpenStreetMap tiles.
- OSRM or OpenRouteService for travel time and route geometry.
- Precompute city travel matrices and cache them.

### Transport data options

| Mode | Options | Live pricing | Notes |
|---|---|---|---|
| **Flights** | Amadeus Self-Service API, Duffel, Kiwi Tequila, Skyscanner partner | Some | Amadeus sandbox is the easiest start |
| **Trains** | IRCTC has no public API; NTES for schedules; data.gov.in; RapidAPI unofficial | No easy official live price | Use static fare tables + IRCTC deep links first |
| **Buses** | RedBus/AbhiBus partner or affiliate, state RTC data | Partner only | Static schedules + deep links first |
| **Cabs** | Uber/Ola partner APIs; government rate cards | Partner only | Estimate + deep link |
| **Local** | Government fare tables, OSRM distance | No | Static rules by city, time and season |
| **Hotels** | Amadeus Hotel Search sandbox, Booking/Expedia/Agoda partner | Partner only | Curated list + deep links first |

**Recommendation:** start with curated data and deep links. Do not scrape live prices in v1. Add partner APIs only when access is approved.

---

## 8. Team split

| Pod | Lead | Backend | AI/ML | Frontend | Data |
|---|---|---|---|---|---|
| **Plan Pod** | Ishan | M1 Groups + Chat | M4 Router + RAG | M6 Chat UI | M3 50% |
| **Together Pod** | Daksh | M2 Plans + Merge | M5 Ranking + OCR | M7 Planning/Money UI | M3 50% |

| Member | Role |
|---|---|
| **Ishan** | Architecture, contracts, backend integration, security, review |
| **Daksh** | Product, UX, frontend integration, demo, review |
| **M1** | Groups, messages, WebSocket, invites |
| **M2** | Shell plans, merge engine, polls, planning board API |
| **M3** | City data, hotels, transport, Docker, CI |
| **M4** | Intent/tool router, LLM assistant, RAG |
| **M5** | Ranking, merge optimizer, OCR/VLM pipeline |
| **M6** | Chat UI, composer, commands, attachments |
| **M7** | Planning board UI, plan modal, money UI, map |

---

## 9. Repo structure

```text
prism/
  frontend/                 Next.js app (mock-first)
    src/app/
    src/components/
    src/lib/
  backend/                  FastAPI app
    app/api/
    app/services/
    app/repositories/
    app/models/
    app/schemas/
    app/workers/
    tests/
  ai/
    router/
    tools/
    ranking/
    rag/
    ocr/
  data/
    city_packs/
    ingestion/
  docs/
    frontend-wiring.md
    adr/
  infra/
  docker-compose.yml
  plan.md
  README.md
```

---

## 10. Development workflow

- `main` is stable only.
- `development` is the integration branch. All feature PRs target `development`.
- Feature branches: `feat/<name>-<scope>`.
- Each PR: one feature, one test, one reviewer.
- Only merge `development` into `main` at working milestones.
- Keep `main` demoable.
- CI: lint, typecheck, tests, build.

---

## 11. Milestones

| Milestone | Goal |
|---|---|
| **M0 — Scaffold** | Mock UI, backend health, docs, development branch |
| **M1 — Groups + chat** | Create group, invite, send messages, realtime |
| **M2 — Shell plans** | Add nodes, dates, gaps, skip |
| **M3 — Merge + polls** | Merge plans, detect overlaps, vote, skip |
| **M4 — Planning board** | Phase 2 branch, topics, PLANNED/Planning/Unplanned |
| **M5 — Options** | Hotels, transport, cheapest/recommended/nearest |
| **M6 — Money** | Splits, dues, proof, OCR/VLM bill check |
| **M7 — AI + polish** | Tool router, RAG, map/routes, demo |

---

## 12. Risks and open questions

- Transport live pricing is legally and technically messy. Start with curated data + deep links.
- Hotel data needs manual curation for 3 cities.
- Scrapers break. Keep provenance and a review queue.
- Merge fairness needs clear rules, not just a model.
- OCR/VLM errors need human confirmation.
- Payment proof images are sensitive. Use signed URLs and access checks.
- LLM cost and latency must be capped.
- Scope creep is the biggest risk. Three cities, hotels only, no MCP in v1.

---

## 13. First scaffold scope

- Mock-only Next.js UI with the WhatsApp-like layout.
- Group list, chat thread, planning sidebar, plan modal, poll card, split card.
- Mock data for Mumbai, Goa and Chennai.
- Backend skeleton with health and placeholder routers.
- `docs/frontend-wiring.md` for connecting mock components to real endpoints later.
- No real backend wiring in the first frontend.
- No MCP.
