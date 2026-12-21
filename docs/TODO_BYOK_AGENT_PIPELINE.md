# TODO (for Claude Opus review): Open-source packaging & BYOK (Bring Your Own Key) Prompt-to-3D Agent Runner

**Status:** Planning & architecture brief only — **no implementation yet**. Written for Claude Opus to review, challenge, simplify, or push back on before any code is written.

---

## 1. Context & the owner's two questions

Today, the repo's workflow is: clone the repo, open an AI coding tool (Claude Code, Codex, Cursor, Antigravity), and let it read `AGENTS.md`, `LEARNED.md`, `lib/printlib.scad`, and `tools/pipeline.sh` to generate a verified 3MF + `.buildpack.zip`.

### Q1: Does this constitute "open source"?
- **Legally:** Only once a recognised **OSI-approved licence** (e.g. MIT, Apache-2.0, GPL-3.0 for code; CERN-OHL / CC-BY-SA for hardware designs) is added in a `LICENSE` file. Right now the licence is explicitly undecided, which legally means "all rights reserved" even though the repo is public.
- **Practically:** Yes, it is already an open-source *engineering toolkit* (parametric OpenSCAD library, overhang/interference/plate-packing verification gates, open `.buildpack.zip` format, and a generic 3D viewer) — **not** just a prompt! The value is the deterministic verification harness (`pipeline.sh`, `overhang_scan.py`, `stlcheck.py`, `pack_parts.py`, `build_viewer.py`) that catches AI CAD mistakes.
- **What makes it *great* open source (beyond "clone and use Claude Code"):**
  1. **Zero-lock-in entrypoint:** Users shouldn't need a specific commercial IDE or Claude Code subscription to run "prompt → verified 3MF". A standalone CLI runner (and optional web/container runner) with **BYOK (Bring Your Own Key)** lets anyone run the exact same gated loop with *any* LLM provider or local model.
  2. **Reproducible environment:** One-command setup (`Dockerfile` / `devcontainer.json` / `brew` + `uv` script) bundling OpenSCAD (Manifold), Python + numpy + opencv + matplotlib, and Node.js so contributors don't spend 2 hours fighting missing dependencies.
  3. **Clear contribution & model-submission path:** `CONTRIBUTING.md`, a clean `projects/` gallery contract, and CI (GitHub Actions) that runs `tools/selftest.sh`, `tools/viewer/test/`, and `buildpack/validate.mjs` on PRs.
  4. **Explicit licence choice** (owner decision; still open).

### Q2: What if users can bring their own API keys (like OpenBot / OpenHands / Aider) to run the agent?
- **High value** — it turns the repo from "developer workflow for people who already have Claude Code" into a **turnkey open-source Prompt-to-3D generator** usable by makers, hobbyists, and CI pipelines.
- **Critical architectural reality:** Generating and verifying a 3D model is **NOT** a single LLM chat completion. The agent must run real local/sandboxed tools in a loop:
  1. Write `spec.md` & `src/<name>.scad`
  2. Run `tools/scad.sh` (OpenSCAD + Manifold) → STL
  3. Run `tools/stlcheck.py` & `tools/overhang_scan.py` (Python + numpy + OpenCV)
  4. Run boolean interference checks with positive controls
  5. Inspect errors, iterate on `.scad` until all gates pass
  6. Run `tools/pack_parts.py`, `make_bambu_project.py`, `export_buildpack.py`, `build_viewer.py`
  Because OpenSCAD + Python/OpenCV cannot run in a plain static Cloudflare page, **execution topology** is the #1 design decision for Opus to review.

---

## 2. Execution topology options (Opus to choose / push back)

| Option | How it runs | Pros | Cons / Risks |
|---|---|---|---|
| **A. Local CLI + Docker BYOK runner (Recommended Phase 1)** | `npx` / `python` CLI (`tools/agent/` or `3dgen`) or `docker run` mounts workspace, accepts user's API key via env var or interactive prompt, runs the agent loop against local OpenSCAD + `pipeline.sh`. | Zero server cost; **user's API key never touches our servers**; full native OpenSCAD Manifold speed; works offline with Ollama/LM Studio; preserves `vywr.app`'s 100% static privacy promise. | User must install Docker or local toolchain (OpenSCAD + Python + Node). |
| **B. Web UI (`vywr.app/create`) + Local Companion Bridge** | Browser UI on `vywr.app` connects to a local daemon (`127.0.0.1`) or downloads a `.buildpack.zip` produced locally. | Nice visual UX for makers without hosting compute; keys stay local. | Extra setup step (install local daemon); CORS/localhost friction. |
| **C. Hosted Sandboxed Runner (Cloudflare Containers / Sandbox SDK / Fly.io / Modal)** | User enters API key in `vywr.app/create` → ephemeral isolated container runs OpenSCAD + `pipeline.sh` with the user's key (held in RAM only, never persisted) → streams progress + returns `.buildpack.zip` directly into `/viewer/`. | True zero-install web demo ("type a prompt, paste key, get a 3MF in 2 minutes"). Huge growth/marketing hook for `vywr.app`. | **High security & ops surface:** handling users' API keys in transit/memory, abuse/crypto-mining prevention in containers, compute bills (OpenSCAD + plate packing takes 1–10 min of CPU per run), breaks `vywr.app`'s "zero backend" simplicity unless hosted on a separate subdomain (e.g. `runner.vywr.app`). |
| **D. GitHub Actions BYOK template ("Fork & Run")** | User forks repo, puts API key in GitHub Secrets, triggers workflow with prompt + printer → Action commits verified 3MF + `.buildpack.zip`. | Free compute (GitHub Actions free tier); zero infra for us; full audit trail in git. | Slower feedback loop (~5–15 min), requires GitHub account. |

**Recommended phased rollout for Opus to evaluate:**
- **Phase 1 (Local CLI + Docker BYOK runner):** Build the provider-agnostic agent loop + tool harness first. Zero infra, zero key-custody liability, immediately useful to every open-source user.
- **Phase 2 (Optional Hosted Sandbox / Cloudflare Sandbox SDK on `run.vywr.app`):** Reuse the exact same Phase 1 runner inside ephemeral containers ONLY if demand justifies compute cost and security hardening. Keep `vywr.app` viewer itself 100% static.

---

## 3. Multi-provider API key matrix (include as many key types as practical)

The agent runner should use a **unified provider abstraction** (either a thin custom adapter over OpenAI-compatible + Anthropic + Gemini native APIs, or an established lightweight SDK like Vercel AI SDK / LiteLLM — **Opus to decide: zero-dep thin adapters vs. SDK**).

### Tier 1 — Primary Frontier & Aggregator APIs (tool-calling + long context required)
| Provider | Auth / Key Type | Env Var(s) | Protocol / Endpoint | Notes |
|---|---|---|---|---|
| **Anthropic (Claude)** | API Key (`sk-ant-...`) | `ANTHROPIC_API_KEY` | Native Messages API (`/v1/messages`) | Prompt caching (`cache_control`) cuts cost massively on repeated `AGENTS.md` + `printlib.scad` reads |
| **OpenAI** | API Key (`sk-...`, `sk-proj-...`) | `OPENAI_API_KEY`, optional `OPENAI_ORG_ID`, `OPENAI_BASE_URL` | Responses / Chat Completions API | Supports reasoning effort (`o3`, `gpt-5*`) |
| **Google Gemini (AI Studio)** | API Key (`AIza...`) | `GEMINI_API_KEY` / `GOOGLE_API_KEY` | Native Gemini API or OpenAI-compat endpoint | Large context window fits full repo docs + SCAD easily |
| **Google Vertex AI** | Service Account JSON / ADC / OAuth Bearer | `GOOGLE_APPLICATION_CREDENTIALS`, `VERTEX_PROJECT`, `VERTEX_LOCATION` | Vertex AI endpoint | Enterprise / GCP credits |
| **OpenRouter** | API Key (`sk-or-v1-...`) | `OPENROUTER_API_KEY` | OpenAI-compatible (`https://openrouter.ai/api/v1`) | Single key unlocks 100+ models (Claude, GPT, Gemini, DeepSeek, Qwen, Llama) |

### Tier 2 — Fast / Cost-Effective Cloud Inference Providers
| Provider | Auth / Key Type | Env Var(s) | Protocol / Endpoint | Notes |
|---|---|---|---|---|
| **DeepSeek** | API Key (`sk-...`) | `DEEPSEEK_API_KEY` | OpenAI-compatible (`https://api.deepseek.com`) | Strong coding/math at very low cost |
| **xAI (Grok)** | API Key (`xai-...`) | `XAI_API_KEY` | OpenAI-compatible (`https://api.x.ai/v1`) | |
| **Groq** | API Key (`gsk_...`) | `GROQ_API_KEY` | OpenAI-compatible (`https://api.groq.com/openai/v1`) | Ultra-fast iteration on open weights |
| **Mistral AI** | API Key | `MISTRAL_API_KEY` | OpenAI-compatible (`https://api.mistral.ai/v1`) | Codestral / Mistral Large |
| **Together AI** | API Key | `TOGETHER_API_KEY` | OpenAI-compatible (`https://api.together.xyz/v1`) | Open-weight models (Qwen-Coder, DeepSeek, Llama) |
| **Fireworks AI** | API Key (`fw_...`) | `FIREWORKS_API_KEY` | OpenAI-compatible (`https://api.fireworks.ai/inference/v1`) | Fast function calling on open weights |
| **Cerebras** | API Key (`csk-...`) | `CEREBRAS_API_KEY` | OpenAI-compatible (`https://api.cerebras.ai/v1`) | Very fast inference |
| **SambaNova** | API Key | `SAMBANOVA_API_KEY` | OpenAI-compatible | |
| **Perplexity** | API Key (`pplx-...`) | `PERPLEXITY_API_KEY` | OpenAI-compatible (`https://api.perplexity.ai/chat/completions`) | Note: limited/no tool-calling on some models — useful for hardware spec lookup, not main loop |
| **Cohere** | API Key | `COHERE_API_KEY` | Native v2 / OpenAI-compat | Command A / Command R+ |
| **Alibaba DashScope (Qwen)** | API Key (`sk-...`) | `DASHSCOPE_API_KEY` | OpenAI-compatible | Qwen3-Coder |
| **Moonshot (Kimi)** | API Key (`sk-...`) | `MOONSHOT_API_KEY` | OpenAI-compatible | |
| **Zhipu (GLM)** | API Key | `ZHIPU_API_KEY` | OpenAI-compatible | |

### Tier 3 — Enterprise Clouds & Edge Gateways
| Provider | Auth / Key Type | Env Var(s) | Protocol / Endpoint | Notes |
|---|---|---|---|---|
| **Azure OpenAI / Azure AI Foundry** | API Key + Endpoint + Deployment Name + API Version (or Entra ID Bearer) | `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_DEPLOYMENT`, `AZURE_OPENAI_API_VERSION` | Azure OpenAI REST | Different URL & header (`api-key`) from standard OpenAI |
| **AWS Bedrock** | IAM Access Key + Secret (+ optional Session Token) OR Bedrock API Key (`ABSK...`) | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_SESSION_TOKEN`, `AWS_REGION` / `AWS_BEARER_TOKEN_BEDROCK` | Bedrock Converse API (SigV4) | Runs Claude, Nova, Llama via AWS billing |
| **Cloudflare Workers AI / AI Gateway** | API Token + Account ID (+ optional Gateway slug) | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CF_AI_GATEWAY` | OpenAI-compatible (`https://api.cloudflare.com/client/v4/accounts/{id}/ai/v1`) | Fits the repo's Cloudflare ecosystem |
| **GitHub Models** | GitHub PAT (`ghp_...` / `github_pat_...`) | `GITHUB_TOKEN` | OpenAI-compatible (`https://models.inference.ai.azure.com`) | Great free/low-friction tier for open-source users |

### Tier 4 — Local / Self-Hosted & Custom OpenAI-Compatible (No Cloud Key Needed)
| Provider | Auth / Key Type | Env Var(s) | Protocol / Endpoint | Notes |
|---|---|---|---|---|
| **Ollama** | None (optional Bearer) | `OLLAMA_HOST` (default `http://127.0.0.1:11434/v1`) | OpenAI-compatible | 100% offline, zero API cost |
| **LM Studio** | None / dummy key | `LMSTUDIO_BASE_URL` (default `http://127.0.0.1:1234/v1`) | OpenAI-compatible | Desktop GUI for local models |
| **vLLM / llama.cpp / LocalAI / LiteLLM Proxy** | Optional Bearer Token | `OPENAI_BASE_URL`, `OPENAI_API_KEY`, `MODEL_ID` | OpenAI-compatible | Catch-all escape hatch for *any* proxy, corporate gateway, or self-hosted cluster |

### Provider capability probing (important!)
Not every model/provider supports reliable OpenSCAD coding + tool calling:
- Require **structured tool calling** (or fall back to strict fenced JSON tool calls for local models that lack native tool schemas).
- Auto-detect or configure per-provider: `max_context_tokens`, `supports_prompt_caching`, `supports_vision` (optional future screenshot inspection), `supports_reasoning_effort`.
- Provide a `--dry-run` / `doctor` command that validates the user's API key (1 tiny test call) AND verifies local tools (`openscad`, `python3` + `numpy`/`cv2`, `node`) before burning tokens.

---

## 4. Agent loop & tool contract (what the BYOK agent actually does)

Instead of giving a BYOK agent arbitrary unrestricted shell access, expose a **small, auditable, sandboxed toolset** scoped strictly to `projects/<name>/`:

1. `read_doc(path)` — read-only access to `AGENTS.md`, `LEARNED.md`, `docs/ONESHOT.md`, `docs/DESIGN_RULES_A2L.md`, `lib/printlib.scad`, `printers/<id>.conf`, and files inside the current project.
2. `write_project_file(rel_path, content)` / `edit_project_file(...)` — writes ONLY under `projects/<name>/` (never modifies `tools/`, `lib/`, or files outside the project directory; path-traversal blocked).
3. `run_stage(stage)` — runs `tools/pipeline.sh projects/<name> <stage>` (`spec`, `build`, `verify`, `package`, `viewer`) with bounded timeout and truncated stdout/stderr returned to the model.
4. `run_scad_check(part, defines)` — compiles one part or interference test via `tools/scad.sh` into a temp dir and returns watertight/volume/bbox/overhang summary.
5. `ask_user(questions)` — pauses only when a mating dimension, hardware spec, or bed-split decision is genuinely missing (matching `docs/ONESHOT.md`).

### Guardrails & cost control
- **Hard budgets (configurable flags):** `--max-steps` (default e.g. 40 tool turns), `--max-cost-usd` (estimated from token usage per provider), `--max-wall-minutes` (default 20 min).
- **Deterministic gates as the source of truth:** The agent cannot declare "done" until `spec`, `build`, `verify` (with positive controls), and `package` exit 0. If it hits the step/cost cap first, it emits an honest partial report listing which gates passed vs. failed.
- **Session resume:** Save conversation + tool log under `.scratch/agent-runs/<id>/` (gitignored) so a user can resume after fixing a spec or topping up credits without re-running from scratch.

---

## 5. Security & key-handling requirements (must pass before any code ships)

1. **Key hygiene (CLI / Docker):**
   - Read keys from environment variables, OS keychain, or interactive hidden prompt (`stdin`); **never** pass keys as CLI flags (leaks in `ps aux` and shell history) and **never** write keys into `projects/`, `exports/`, logs, or `.buildpack.zip`.
   - Redact any string matching known key prefixes (`sk-`, `AIza`, `gsk_`, `xai-`, `fw_`, `pplx-`, `ghp_`, `ABSK`) from saved logs and error output.
2. **Key hygiene (if Phase 2 hosted web runner is ever built):**
   - Keys travel only over HTTPS in request headers (`X-Provider-Key`), held only in ephemeral container memory for that job, zero disk persistence, zero logging.
   - Separate origin from `vywr.app` (`run.vywr.app`) so `vywr.app`'s static CSP (`connect-src 'self'`) and "zero backend" guarantee remain intact.
3. **Sandbox isolation:**
   - The agent cannot execute arbitrary shell commands outside `run_stage` / `run_scad_check`, and `tools/scadlint.py` / `build_viewer.py` already reject path traversal and unsafe expressions.
   - In Docker / hosted mode: `--network=none` for the OpenSCAD/Python execution container (only the thin orchestrator calls the LLM API endpoint), CPU/RAM/disk quotas, and no-new-privileges.

---

## 6. Open questions for Claude Opus review

1. **Runner language & SDK:** Should the Phase 1 BYOK CLI (`tools/agent/`) be **Node.js (ESM)** (reusing `tools/node.sh` and `tools/buildpack/` validation) or **Python** (living alongside `stlcheck.py` / `build_viewer.py`)? And should we use **zero-dependency thin HTTP adapters** (3 protocols: OpenAI-compat, Anthropic, Gemini + optional AWS SigV4) or a library like **Vercel AI SDK** / **LiteLLM**?
2. **Open-source repo polish first vs. BYOK runner first:** What is the smallest sequence of milestones?
   - M0: Licence decision (owner) + `CONTRIBUTING.md` + `Dockerfile` (reproducible OpenSCAD Manifold + Python + Node) + GitHub Actions CI (`selftest.sh` + viewer tests).
   - M1: Phase 1 local BYOK CLI (`3dgen` / `tools/agent/`) supporting Anthropic, OpenAI, Gemini, OpenRouter, Ollama, and generic OpenAI-compatible endpoints (covers ~90% of providers via 3 adapters).
   - M2: Enterprise auth adapters (Azure OpenAI, AWS Bedrock SigV4, Vertex AI, Cloudflare AI Gateway) + cost/budget tracker + resume.
   - M3 (optional, owner decision): Hosted sandboxed runner or GitHub Actions BYOK workflow + `vywr.app` integration.
3. **Model quality reality check:** Smaller/cheaper models often struggle with 3D spatial reasoning in OpenSCAD. Should the CLI include a tiny **benchmark task** (e.g. a 2-part snap-fit clip with 1 interference check) so users can test whether their chosen model/local Ollama model can actually pass the repo's gates before attempting a complex mechanism?
4. **Relationship to `AGENTS.md` / `ONESHOT.md`:** The BYOK runner should load `AGENTS.md`, `LEARNED.md`, `docs/ONESHOT.md`, and `docs/DESIGN_RULES_A2L.md` dynamically as system context — never duplicate those rules in a second prompt file that drifts out of sync.

---

## 7. Done when (acceptance criteria for whoever implements this after Opus's review)
- Opus has reviewed and signed off on the architecture, language/SDK choice, and milestone order (pushing back on anything over-engineered).
- No code is written until that review is complete.
- Licence choice remains explicitly with the owner.
