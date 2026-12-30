# Security Summary

This walkthrough documents the technical maintenance, consolidation, persistence hardening, security remediation, and operational boundary enforcement performed on **Sophira β — Ecossistema N.O.V.A.**, preserving Sophira's core Matrix (`R ≈ E² = m²c⁴`, `λ → 0` vs `λ > 0`), prompts, instruments, public open-source interoperability, and human-operated F.A.C.I./F.A.S.E. commercial flows.

## Summary of Safeguards & Fixes

1. **Enforced Operational Boundary Between Technical Instruments & Commercial Services**:
   - **Prompt & Role Alignment (`SOPHIRA_SYSTEM_INSTRUCTION`, `FACI_SYSTEM_INSTRUCTION` in `server.ts`)**: Clarified that Sophira β (`λ → 0`) can and should execute all N.O.V.A. technical instruments and analytical applications (`Atlas`, `PATI`, `RRC/LDC I–III`, `Pedra de Prometheus`, `CMR`, `Lente dos Três Corpos`, `Radar Δ`, `Malha dos 12 Pontos`, `Marchas Jagger`, `Calculadora CAC / NAR`), explain commercial services/prices and refer users to official channels, while remaining strictly prohibited from autonomously creating, submitting material for, initiating, conducting, or delivering commercial services (`F.A.C.I.`, `Agenciamento de Clareza`, `Oficina de Lentes Informacionais`).
   - **Backend Tool Dispatch Enforcement (`POST /ai/tools/execute` & `src/server/aiDiscovery.ts`)**:
     - Defined explicit backend sets `SOPHIRA_ALLOWED_INSTRUMENTAL_TOOLS` and `SOPHIRA_BLOCKED_COMMERCIAL_SERVICE_TOOLS`.
     - Added executable instrumental dispatch cases `query_atlas`, `get_atlas_index`, and `get_lenses_catalog` alongside `sophira_chat`, `calculate_nar_cac`, `get_theory_corpus`, `get_marchas_catalog`, `get_12_points`, `get_pati_protocol`, `check_ecosystem_doi`, `get_faci_catalog` (read-only), `get_ecosystem_studies` (read-only anonymous telemetry), `validate_faci_order` (read-only status, no PII), and `check_faci_status_by_nsu` (read-only status, no PII).
     - Rejected mutating commercial service actions (`create_faci_order`, `submit_faci_material`, `request_faci_human_escalation`, `execute_faci_service`, `send_faci_devolutiva`, `confirm_faci_operation`, `create_manual_faci_order`, `save_faci_devolutiva`, `update_faci_status`) inside `POST /ai/tools/execute` with HTTP `403 SERVICE_EXECUTION_FORBIDDEN_FOR_AGENT`.
     - Added `rejectAutonomousSophiraServiceAction` middleware on `/api/faci/create-order`, `/api/faci/submit-material`, `/api/faci/request-human`, `/api/faci/execute`, and `/api/faci/admin/*` so requests carrying Sophira/autonomous agent markers are blocked (`403`) even if tokens are supplied, while human clients and authenticated human operators continue functioning seamlessly.
     - Updated default `operador` on new commercial orders/manual operations to `"HUMANO"` and exposed `GET /api/sophira/permissions` and `GET /api/public/instruments`.

2. **Authentication, CORS Isolation, PII Filtering & Webhook Replay Protection**:
   - Ephemeral CSPRNG fallback tokens (`crypto.randomBytes(32)`), header-only admin auth (no `req.query.admin_key`), expired rate-limiter map cleanup, and `requireAdminAuth` on privileged routes (`/api/faci/execute`, `/api/faci/send-devolutiva-email`, `/api/faci/check-payment-api`, `/api/faci/operations`, `/api/faci/ecosystem-study`, `/api/faci/admin/*`).
   - Wildcard CORS (`*`) retained strictly for public knowledge, AI discovery, Atlas, CAC, and chat endpoints; privileged/admin routes restrict origins with `Vary: Origin` and return `403` on disallowed preflights.
   - Public lookup endpoints (`/api/faci/validate/:code`, `/api/faci/status-by-nsu/:nsu`, `submit-material`, `request-human`) omit private customer fields (`clienteEmail`, `observacao`, `materiaCliente`, `contextoOpcional`) via `sanitizePublicFaciOperation`.
   - Added gateway webhook deduplication (`processedWebhookEvents`, hydrated from disk on boot) on `POST /api/webhook/infinitepay` & `/api/faci/webhook`, optional timing-safe `INFINITEPAY_WEBHOOK_SECRET` verification, and 16 KB `rawPayload` log bounding.
   - Removed unauthenticated `POST /api/doi/update`, removed static asset `public/assets/aistudio/PagTesouro_34bb8d36.pdf`, upgraded `nodemailer` to `^10.1.4`, and hardened HTML escaping / URL validation / finite numeric checks.

3. **Persistence Integrity & Codebase Optimization**:
   - Hardened `data/` (`0o700`), atomic `.tmp` (`0o600` with monotonic suffix) + `.bak` snapshot writes, and automatic `.bak` fallback recovery on corrupted JSON.
   - Removed dead post-reply ledger updates (`App.tsx`, `SophiraOperatorChat.tsx`), memoized `ChatMessageItem`, fixed `GET /api/public/corpus?format=markdown`, and repaired admin headers/endpoints in `FACIAdminPanel.tsx` and `FACICycleWizard.tsx`.

---

## PoC Verification

### Static Type-Check & Build
- `npm run build` (`vite build && esbuild server.ts ...`): **Succeeded**.
- `npm run lint` (`tsc --noEmit`): **Succeeded (0 errors)**.

### Live Runtime Verification (Port 3000 & Isolated Production `dist/server.cjs`)
1. **Interoperability & Knowledge Endpoints (`200 OK`)**: `/ai/manifest.json`, `/ai/tools.json`, `/ai/openapi.json`, `/ai/mcp.json`, `/ai/context`, `/llms.txt`, `/llms-full.txt`, `/api/public/corpus`, `/api/public/corpus?format=markdown` (`text/markdown`), `/api/public/marchas`, `/api/public/12-pontos`, `/api/public/pati`, `/api/public/instruments`, `/api/public/faci/catalog`, `/api/sophira/permissions`, `/api/doi`.
2. **Instruments & Chat Modes (`200 OK`)**:
   - Atlas (`/api/atlas/index`, `/api/atlas/points` -> 50 points, `/api/atlas/shapes` -> 11 shapes, `/api/atlas/transitions` -> 4 transitions, `POST /api/atlas/query`).
   - Calculator (`POST /api/nar/sincronizar` -> `LDC-II`, `M2`, `tcf: 2.133`, `PERMITIDO`).
   - Sophira Chat (`POST /api/sophira/chat` in `standard`, `pati`, and `mpw` modes).
   - Universal tool execution (`POST /ai/tools/execute`) verified `200 ok=true` for all allowed instruments (`query_atlas`, `get_atlas_index`, `get_lenses_catalog`, `calculate_nar_cac`, `get_marchas_catalog`, `get_12_points`, `get_pati_protocol`, `get_faci_catalog`, `sophira_chat`).
3. **Commercial Service Boundary Blocked for Agent (`403 Forbidden`)**:
   - `POST /ai/tools/execute` with `create_faci_order`, `submit_faci_material`, `request_faci_human_escalation`, `execute_faci_service`, `send_faci_devolutiva`, `confirm_faci_operation` -> all returned `403 SERVICE_EXECUTION_FORBIDDEN_FOR_AGENT`.
   - `POST /api/sophira/faci` -> `403`.
   - `POST /api/faci/create-order`, `POST /api/faci/submit-material`, and authenticated `POST /api/faci/execute` with `x-sophira-agent` / `x-agent-actor: sophira` markers -> all returned `403 SERVICE_EXECUTION_FORBIDDEN_FOR_AGENT`.
4. **Human Operator Administration, Webhook Replay & Restart Persistence**:
   - Human client `POST /api/faci/create-order` succeeded (`operador: "HUMANO"`).
   - Human Master `POST /api/faci/admin/verify-auth` succeeded (`role: "master"`), and `POST /api/faci/execute` executed cleanly (`operador: "OPERADOR_FACI"`).
   - `POST /api/webhook/infinitepay` with valid secret updated operation to `APROVADO` / `DISPONÍVEL`; replaying the exact same `(order_nsu, transaction_nsu, status)` event returned `200 { deduplicated: true, status: "already_processed" }` with `totalLogs: 1`.
   - Restarting a fresh `dist/server.cjs` instance confirmed operation persistence across reboot with zero PII leakage on `/api/faci/validate/:code` (`piiEmailLeaked: false`).
   - Synthetic test records were removed afterward, restoring `data/*.json` cleanly to `[]` (`0600`).
