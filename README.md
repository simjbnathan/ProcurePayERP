# ProcurePay ERP

ProcurePay ERP is an enterprise-style Purchase-to-Pay learning application planned for React, ASP.NET Core, SQL Server, Docker, and Azure-ready deployment.

## Implementation Plan

The detailed phased implementation plan is at [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md).

## Goal

Build a small but production-minded MVP that teaches the full purchase-to-pay workflow:

- Vendor management
- Item management
- Purchase orders
- Goods receipts
- AP vouchers
- Voucher posting and GL entries
- Vendor payments
- Authentication, authorization, audit logs, and testing

## Target Stack

- Frontend: React, TypeScript, Vite
- Backend: ASP.NET Core Web API
- Architecture: Clean Architecture
- Database: SQL Server with EF Core
- Local environment: Docker Compose
- Future deployment: Azure App Service or Azure Container Apps with Azure SQL

## Planned Structure

```text
ProcurePayErp/
  src/
    backend/
      ProcurePay.Api/
      ProcurePay.Application/
      ProcurePay.Domain/
      ProcurePay.Infrastructure/
    frontend/
      procurepay-web/
  tests/
  docs/
  ProcurePayErp.sln
```

## Planned Project Dependencies

- `ProcurePay.Domain` contains core entities and business rules. It has no project dependencies.
- `ProcurePay.Application` contains use cases, DTOs, validators, and interfaces. It depends on `Domain`.
- `ProcurePay.Infrastructure` contains EF Core, SQL Server persistence, repositories, and external adapters. It depends on `Application` and `Domain`.
- `ProcurePay.Api` contains HTTP endpoints, middleware, authentication, and dependency injection composition. It depends on `Application` and `Infrastructure`.
- `procurepay-web` is the React frontend and communicates with the API over HTTP.

The repository includes `NuGet.config` with inherited package sources cleared. Packages should restore from public `nuget.org` only; do not use private company feeds for this learning project.

## Local Prerequisites

- .NET SDK 10.0.101 or later compatible SDK
- Node.js 22.22.2 for the Vite frontend phase
- npm 10.9.7 or later
- Docker Desktop or Docker Engine for the future local SQL Server and compose phase

Current environment notes from Phase 1 validation:

- .NET SDK detected: `10.0.101`
- Node was upgraded with `nvm-windows` for Phase 3: `v22.22.2`.
- npm detected after the Node upgrade: `10.9.7`.
- `docker` was not found on PATH during Phase 4 validation, so Compose runtime checks require Docker installation locally.
- The folder is not currently initialized as a Git repository.

## Phase Status

Phase 1 is complete when this repository has:

- A root solution file
- Backend, frontend, tests, and docs folders
- Baseline `.gitignore`
- Baseline `.editorconfig`
- This README

Phase 2 adds the backend Clean Architecture project skeleton, a health endpoint, global exception middleware, and smoke tests.

Phase 3 adds the React, TypeScript, and Vite frontend shell with routing, API client configuration, CORS support, and frontend smoke tests.

Phase 4 adds Docker Compose, API/frontend Dockerfiles, SQL Server container configuration, and the initial EF Core infrastructure.

No business modules are implemented in Phases 1 through 4.

## Git Workflow

Use a simple phase-based Git workflow for learning:

- Keep `main` stable.
- Create one short-lived branch per phase.
- Commit each phase separately.
- Run builds and tests before merging.

See [docs/git-strategy.md](docs/git-strategy.md) for the project Git strategy.

## Validation Commands

Use a repo-local .NET CLI home if the environment blocks writes to the default user profile:

```powershell
$env:DOTNET_CLI_HOME = "$PWD\.dotnet_home"
$env:DOTNET_SKIP_FIRST_TIME_EXPERIENCE = "1"
dotnet restore .\ProcurePayErp.sln
dotnet build .\ProcurePayErp.sln
dotnet test .\ProcurePayErp.sln
```

Use `-m:1` if the local compiler process is canceled during parallel builds in constrained environments:

```powershell
dotnet build .\ProcurePayErp.sln -m:1
dotnet test .\ProcurePayErp.sln -m:1
```

Frontend validation:

```powershell
cd .\src\frontend\procurepay-web
npm install
npm run build
npm test
```

Docker Compose local environment:

```powershell
copy .env.example .env
docker compose up --build
```

Expected local URLs:

- Frontend: `http://localhost:5173`
- API health: `http://localhost:5030/health`
- SQL Server: `localhost,14333`
