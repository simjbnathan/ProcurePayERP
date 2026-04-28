# ProcurePay ERP

ProcurePay ERP is an enterprise-style Purchase-to-Pay learning application planned for React, ASP.NET Core, SQL Server, Docker, and Azure-ready deployment.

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

## Local Prerequisites

- .NET SDK 10.0.101 or later compatible SDK
- Node.js LTS for the future Vite frontend phase
- npm
- Docker Desktop or Docker Engine for the future local SQL Server and compose phase

Current environment notes from Phase 1 validation:

- .NET SDK detected: `10.0.101`
- Node detected: `v12.22.12`; this is older than modern Vite requirements and should be upgraded before Phase 3.
- `npm --version` failed in the current sandbox due to profile path access permissions.
- `docker` was not found on PATH.
- The folder is not currently initialized as a Git repository.

## Phase Status

Phase 1 is complete when this repository has:

- A root solution file
- Backend, frontend, tests, and docs folders
- Baseline `.gitignore`
- Baseline `.editorconfig`
- This README

No business modules are implemented in Phase 1.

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
```

Because Phase 1 intentionally contains no projects yet, restore and build validate the solution file only. Backend projects will be added in Phase 2.
