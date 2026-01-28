<!-- Auto-generated: tailored guidance for AI coding agents. Edit with care. -->
# Repository AI agent instructions

This repository currently appears to contain no source files or manifests in the project root. Before making code changes, confirm with the human owner whether code should be uploaded, or point me to the correct folder.

If you find source files elsewhere, follow the discovery checklist below and then re-run agent tasks.

1) Discovery checklist (what to look for)
- **Language manifests:** `package.json`, `requirements.txt`, `pyproject.toml`, `pom.xml`, `build.gradle`, `Cargo.toml`, `*.sln`.
- **Top-level folders:** `src/`, `app/`, `backend/`, `frontend/`, `services/`, `cmd/`.
- **Container/orchestration:** `Dockerfile`, `docker-compose.yml`, `k8s/`, `charts/`.
- **CI/CD and infra:** `.github/workflows/`, `azure-pipelines.yml`, `Jenkinsfile`, `terraform/`.
- **Run/test hints:** `README.md`, `Makefile`, `tasks.json`.

2) When code is present — concise agent workflow
- **Scan for manifests first:** Use the presence of a manifest to infer build/test commands (examples below).
- **Preserve existing docs:** If a `.github/copilot-instructions.md` already exists, merge rather than overwrite. Keep any repository-specific commands.

3) Common build/test commands (detect and run only when corresponding manifests exist)
- Node: `npm install` then `npm test` (if `package.json` exists).
- Python: create venv and `pip install -r requirements.txt`, run `pytest` if present.
- .NET: `dotnet build` and `dotnet test` (look for `.sln` or `*.csproj`).
- Java(Maven): `mvn -B test` (if `pom.xml`).
- Java(Gradle): `./gradlew test` or `gradle test` (if `build.gradle`).

4) What to document in this file when code is present (concise, project-specific)
- **Big-picture architecture:** list major components (API, worker, web UI), service boundaries, and data flows with file references (e.g., `services/auth/`, `api/handlers/*`).
- **Critical dev commands:** exact build, test, and run commands discovered in manifests or `README.md`.
- **Conventions:** file/layout conventions (where to add new endpoints, how to register services), configuration locations (e.g., `config/`, `.env`), and any non-standard patterns.
- **Integration points:** external services, databases, queues, and where credentials/config live.

5) Merging guidance for agents
- If the repo already contains a `.github/copilot-instructions.md`, insert a short section under a new header called **Agent Additions** and include only new, verifiable facts discovered by the agent. Do not remove human-provided instructions.

6) When unsure or missing information
- Ask the repo owner for: (a) the intended language/runtime, (b) build/test commands, and (c) any secret or external service endpoints needed to run locally.

7) Examples of helpful evidence (include when adding to this file)
- File paths that reveal structure (e.g., `services/payment/handler.go` shows a payments service).
- `docker-compose.yml` services listing (copy the service names and primary ports).
- `README.md` sections titled **Development** or **Run locally** — copy exact commands.

If you want, I can re-run discovery after you upload the repository contents or point me to a different folder. What would you like me to do next?
