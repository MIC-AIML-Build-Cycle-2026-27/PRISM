# Frontend wiring

The frontend is **mock-only** right now. It reads local data and never calls a backend.
The goal is to keep the UI stable while the API is built, then swap one adapter.

## Where the mock lives

- Types: `frontend/src/lib/types.ts`
- Mock data: `frontend/src/lib/mock/data.ts`
- Adapter: `frontend/src/lib/api/client.ts`
- Screen logic: `frontend/src/components/AppShell.tsx`

## Switch to a real API

1. Copy `frontend/.env.example` to `frontend/.env.local`.
2. Set:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   NEXT_PUBLIC_USE_MOCK=false
   ```
3. In `frontend/src/lib/api/client.ts`, replace each mock body with a `fetch` call.
   Keep the function name and return type the same so components do not change.

Example:

```ts
export async function listGroups(): Promise<Group[]> {
  const response = await fetch(`${API_BASE_URL}/groups`);
  if (!response.ok) throw new Error("Could not load groups");
  return response.json();
}
```

## Expected endpoints

These are the contracts the scaffold assumes. Adjust only the adapter if the backend
chooses different paths.

| UI action | Method | Endpoint |
| --- | --- | --- |
| Load sidebar groups | `GET` | `/groups` |
| Load chat messages | `GET` | `/groups/{groupId}/messages` |
| Send a message | `POST` | `/groups/{groupId}/messages` |
| Load right-side status board | `GET` | `/groups/{groupId}/plan-items` |
| Ask `@ai` | `POST` | `/groups/{groupId}/ai/query` |
| Vote on a poll | `POST` | `/groups/{groupId}/polls/{pollId}/vote` |
| Mark a split share paid | `POST` | `/groups/{groupId}/splits/{splitId}/shares/{shareId}/pay` |

## Shape rules

- Keep the JSON field names exactly matching `frontend/src/lib/types.ts` for now.
- `PlanStatus` is `"planned" | "planning" | "unplanned"`.
- `Message.kind` is `"text" | "system" | "poll" | "split"`.
- Use ISO timestamps in a new `createdAt` field if you want real sorting later; the UI
  currently displays the human-readable `time` string.

## What is intentionally not wired

- Auth, file uploads, WebSockets, payments and OCR are mocked.
- `#` commands and `@ai` both work locally; only `POST /ai/query` is needed when the
  real router is ready.
- No backend call is required to publish the mock UI.
