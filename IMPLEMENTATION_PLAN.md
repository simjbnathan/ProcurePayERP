# ProcurePay ERP Implementation Plan

Project goal: build an enterprise-style Purchase-to-Pay ERP learning application using React, ASP.NET Core Web API, SQL Server, Docker, and Azure-ready architecture.

The MVP stays small but production-minded. Each phase should be implemented as one vertical slice where possible, committed separately, and validated before moving forward.

## Architecture Dependency Rules

- `ProcurePay.Domain`: core entities, enums, value objects, and business rules. No project dependencies.
- `ProcurePay.Application`: use cases, DTOs, validation, service interfaces, and application contracts. Depends on `Domain`.
- `ProcurePay.Infrastructure`: EF Core, SQL Server, repositories, identity persistence, and external adapters. Depends on `Application` and `Domain`.
- `ProcurePay.Api`: HTTP endpoints, middleware, authentication setup, dependency injection, API contracts, and hosting. Depends on `Application` and `Infrastructure`.
- `src/frontend/procurepay-web`: React application that calls `ProcurePay.Api` over HTTP. It does not reference backend projects directly.

## Phase Rules

- Implement one phase per branch and commit.
- Keep the feature scope narrow and complete before starting the next phase.
- Include validation, error handling, and tests in every business phase.
- Avoid broad abstractions until at least two real use cases need them.
- Prefer simple CRUD and workflow rules over enterprise complexity.

## 1. Repository Setup

### Objective

Create the baseline repository structure, documentation, solution file, editor settings, and local development conventions.

### Checklist

- [ ] Create root solution and folder structure.
- [ ] Add baseline README and implementation plan.
- [ ] Add `.gitignore`, `.editorconfig`, `.dockerignore`, `.env.example`, and `NuGet.config`.
- [ ] Add `docs/git-strategy.md`.
- [ ] Confirm the intended project dependency direction.

### Files/folders to create or modify

- `README.md`
- `IMPLEMENTATION_PLAN.md`
- `docs/git-strategy.md`
- `.gitignore`
- `.editorconfig`
- `.dockerignore`
- `.env.example`
- `NuGet.config`
- `ProcurePayErp.sln`
- `src/backend/`
- `src/frontend/`
- `tests/`

### Backend work

- Create the solution shell.
- Reserve backend folders for `ProcurePay.Api`, `ProcurePay.Application`, `ProcurePay.Domain`, and `ProcurePay.Infrastructure`.

### Frontend work

- Reserve `src/frontend/procurepay-web`.
- Document expected Node and npm versions.

### Database work

- Add `.env.example` placeholders for SQL Server connection values.
- Do not create schema yet.

### Tests to add

- None yet, but create the `tests/` folder.

### Commands to run

```powershell
dotnet --version
node --version
npm --version
git status
```

### Definition of done

- [ ] Repository has the planned folder structure.
- [ ] README explains the project goal, stack, and validation commands.
- [ ] The implementation plan is visible at the repository root.
- [ ] Git strategy is documented.
- [ ] This phase can be committed independently.

Recommended commit message: `docs: add repository setup plan`

## 2. Backend Clean Architecture Setup

### Objective

Create the .NET backend project skeleton with strict Clean Architecture dependency direction, a health endpoint, global error handling, and backend smoke tests.

### Checklist

- [ ] Create `Api`, `Application`, `Domain`, and `Infrastructure` projects.
- [ ] Wire project references in the correct direction.
- [ ] Add dependency injection extension methods.
- [ ] Add global exception middleware.
- [ ] Add `/health` endpoint.
- [ ] Add basic API and application tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Api/`
- `src/backend/ProcurePay.Application/`
- `src/backend/ProcurePay.Domain/`
- `src/backend/ProcurePay.Infrastructure/`
- `tests/ProcurePay.Api.Tests/`
- `tests/ProcurePay.Application.Tests/`
- `ProcurePayErp.sln`

### Backend work

- Add ASP.NET Core Web API project.
- Add class library projects for Application, Domain, and Infrastructure.
- Configure references:
  - `Application -> Domain`
  - `Infrastructure -> Application, Domain`
  - `Api -> Application, Infrastructure`
- Add `AddApplication()` and `AddInfrastructure()` registration extensions.
- Add global exception middleware returning consistent problem details.
- Add `/health` endpoint returning API status.

### Frontend work

- None in this phase.

### Database work

- None in this phase.

### Tests to add

- API test for `/health`.
- Application smoke test proving the test project runs.
- Architecture test or simple project reference review documented in README.

### Commands to run

```powershell
$env:DOTNET_CLI_HOME = "$PWD\.dotnet_home"
$env:DOTNET_SKIP_FIRST_TIME_EXPERIENCE = "1"
dotnet restore .\ProcurePayErp.sln
dotnet build .\ProcurePayErp.sln
dotnet test .\ProcurePayErp.sln
```

### Definition of done

- [ ] Solution builds.
- [ ] Tests pass.
- [ ] `/health` endpoint works.
- [ ] Dependency direction is documented and enforced by project references.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add clean architecture backend skeleton`

## 3. Frontend React Setup

### Objective

Create the React, TypeScript, and Vite frontend shell with routing, API configuration, basic layout, and frontend smoke tests.

### Checklist

- [ ] Create Vite React TypeScript app.
- [ ] Add routing.
- [ ] Add API client configuration.
- [ ] Add environment variable handling.
- [ ] Add app layout and health/status page.
- [ ] Add frontend tests.
- [ ] Configure API CORS for local frontend.

### Files/folders to create or modify

- `src/frontend/procurepay-web/`
- `src/frontend/procurepay-web/src/`
- `src/frontend/procurepay-web/src/api/`
- `src/frontend/procurepay-web/src/pages/`
- `src/frontend/procurepay-web/src/components/`
- `src/backend/ProcurePay.Api/Program.cs`
- `README.md`

### Backend work

- Configure CORS for `http://localhost:5173`.
- Confirm `/health` can be called from the frontend.

### Frontend work

- Add Vite app with React and TypeScript.
- Add router with initial pages:
  - Dashboard
  - Vendors placeholder
  - Items placeholder
  - Purchase Orders placeholder
- Add API client with `VITE_API_BASE_URL`.
- Add health check UI.

### Database work

- None in this phase.

### Tests to add

- Frontend render smoke test.
- API client configuration test.

### Commands to run

```powershell
cd .\src\frontend\procurepay-web
npm install
npm run build
npm test
```

```powershell
dotnet test .\ProcurePayErp.sln
```

### Definition of done

- [ ] Frontend builds.
- [ ] Frontend tests pass.
- [ ] Backend tests still pass.
- [ ] Frontend can call API health endpoint in local development.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add react frontend shell`

## 4. Docker Compose Local Environment

### Objective

Run the API, frontend, and SQL Server locally through Docker Compose with environment-based configuration.

### Checklist

- [ ] Add API Dockerfile.
- [ ] Add frontend Dockerfile.
- [ ] Add SQL Server service.
- [ ] Add Docker Compose networking and environment variables.
- [ ] Add EF Core DbContext skeleton.
- [ ] Add database health checks where practical.

### Files/folders to create or modify

- `docker-compose.yml`
- `.env.example`
- `.dockerignore`
- `src/backend/ProcurePay.Api/Dockerfile`
- `src/frontend/procurepay-web/Dockerfile`
- `src/backend/ProcurePay.Infrastructure/Persistence/`
- `src/backend/ProcurePay.Api/appsettings.json`
- `src/backend/ProcurePay.Api/appsettings.Development.json`

### Backend work

- Configure connection string loading.
- Register `ProcurePayDbContext`.
- Add a startup check that validates database connectivity in development only.

### Frontend work

- Configure container build and runtime API base URL.
- Keep the frontend deployable as a static app or container.

### Database work

- Add SQL Server container configuration.
- Add initial empty EF Core migration only if the DbContext needs schema metadata.

### Tests to add

- API integration test using test configuration.
- Optional DbContext construction test.

### Commands to run

```powershell
copy .env.example .env
docker compose up --build
docker compose ps
```

```powershell
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm test
```

### Definition of done

- [ ] `docker compose up --build` starts the stack.
- [ ] Frontend is reachable at `http://localhost:5173`.
- [ ] API health is reachable at `http://localhost:5030/health`.
- [ ] SQL Server is reachable at `localhost,14333`.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add docker compose local environment`

## 5. Vendor Module CRUD

### Objective

Build the first real vertical slice: manage vendors with validation, persistence, API endpoints, UI, and tests.

### Checklist

- [ ] Add Vendor domain entity.
- [ ] Add create, update, list, detail, and deactivate use cases.
- [ ] Add EF Core configuration and migration.
- [ ] Add API endpoints.
- [ ] Add frontend vendor list and form.
- [ ] Add validation and error display.
- [ ] Add tests across domain, application, API, and frontend.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/Vendors/`
- `src/backend/ProcurePay.Application/Vendors/`
- `src/backend/ProcurePay.Infrastructure/Persistence/Configurations/`
- `src/backend/ProcurePay.Api/Controllers/VendorsController.cs`
- `src/frontend/procurepay-web/src/features/vendors/`
- `tests/ProcurePay.Application.Tests/Vendors/`
- `tests/ProcurePay.Api.Tests/Vendors/`

### Backend work

- Vendor fields for MVP:
  - Vendor code
  - Name
  - Email
  - Phone
  - Tax identifier
  - Payment terms
  - Active status
- Enforce unique vendor code.
- Return consistent validation errors.

### Frontend work

- Vendor list with search/filter.
- Create/edit form.
- Detail view or side panel.
- Deactivate action with confirmation.
- Inline validation and API error messages.

### Database work

- Add `Vendors` table.
- Add unique index on vendor code.
- Add migration.

### Tests to add

- Domain validation tests.
- Application use case tests.
- API CRUD tests.
- Frontend form validation and render tests.

### Commands to run

```powershell
dotnet ef migrations add AddVendors --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] Vendor CRUD works end to end.
- [ ] Invalid vendor data is rejected in API and UI.
- [ ] Duplicate vendor code is handled cleanly.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add vendor management vertical slice`

## 6. Item Module CRUD

### Objective

Add item management as the second master-data vertical slice.

### Checklist

- [ ] Add Item domain entity.
- [ ] Add item use cases.
- [ ] Add EF Core mapping and migration.
- [ ] Add API endpoints.
- [ ] Add frontend item list and form.
- [ ] Add tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/Items/`
- `src/backend/ProcurePay.Application/Items/`
- `src/backend/ProcurePay.Api/Controllers/ItemsController.cs`
- `src/frontend/procurepay-web/src/features/items/`
- `tests/ProcurePay.Application.Tests/Items/`
- `tests/ProcurePay.Api.Tests/Items/`

### Backend work

- Item fields for MVP:
  - Item code
  - Name
  - Description
  - Unit of measure
  - Standard cost
  - Active status
- Enforce unique item code.
- Validate non-negative standard cost.

### Frontend work

- Item list with search/filter.
- Create/edit form.
- Deactivate action.
- Validation and error display.

### Database work

- Add `Items` table.
- Add unique index on item code.
- Add migration.

### Tests to add

- Item validation tests.
- Application CRUD tests.
- API CRUD tests.
- Frontend form tests.

### Commands to run

```powershell
dotnet ef migrations add AddItems --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] Item CRUD works end to end.
- [ ] Duplicate item code is handled cleanly.
- [ ] Standard cost and required fields are validated.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add item management vertical slice`

## 7. Purchase Order Module

### Objective

Create purchase orders from vendors and items with line totals, statuses, validation, and basic approval-ready structure.

### Checklist

- [ ] Add Purchase Order aggregate.
- [ ] Add create, update draft, submit, approve, cancel, list, and detail use cases.
- [ ] Add API endpoints.
- [ ] Add frontend purchase order workflow.
- [ ] Add database migration.
- [ ] Add tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/PurchaseOrders/`
- `src/backend/ProcurePay.Application/PurchaseOrders/`
- `src/backend/ProcurePay.Api/Controllers/PurchaseOrdersController.cs`
- `src/frontend/procurepay-web/src/features/purchaseOrders/`
- `tests/ProcurePay.Application.Tests/PurchaseOrders/`
- `tests/ProcurePay.Api.Tests/PurchaseOrders/`

### Backend work

- Purchase Order fields for MVP:
  - PO number
  - Vendor
  - Order date
  - Required date
  - Status: Draft, Submitted, Approved, Cancelled
  - Lines with item, quantity, unit cost, and line total
- Generate PO number server-side.
- Validate active vendor and active items.
- Prevent approval of empty POs.

### Frontend work

- Purchase order list by status.
- Create/edit draft form with line editor.
- Submit, approve, and cancel actions.
- Detail page showing header, lines, and totals.

### Database work

- Add `PurchaseOrders` and `PurchaseOrderLines` tables.
- Add indexes for PO number, vendor, and status.
- Add migration.

### Tests to add

- Aggregate total calculation tests.
- Status transition tests.
- Application workflow tests.
- API endpoint tests.
- Frontend line editor tests.

### Commands to run

```powershell
dotnet ef migrations add AddPurchaseOrders --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] PO workflow works from draft through approval.
- [ ] Invalid status transitions are rejected.
- [ ] Totals are calculated server-side.
- [ ] UI handles validation and API errors.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add purchase order workflow`

## 8. Goods Receipt Module

### Objective

Record receipt of goods against approved purchase orders and track received quantities.

### Checklist

- [ ] Add Goods Receipt aggregate.
- [ ] Add receive goods use case.
- [ ] Add API endpoints.
- [ ] Add frontend receiving screen.
- [ ] Add database migration.
- [ ] Add tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/GoodsReceipts/`
- `src/backend/ProcurePay.Application/GoodsReceipts/`
- `src/backend/ProcurePay.Api/Controllers/GoodsReceiptsController.cs`
- `src/frontend/procurepay-web/src/features/goodsReceipts/`
- `tests/ProcurePay.Application.Tests/GoodsReceipts/`
- `tests/ProcurePay.Api.Tests/GoodsReceipts/`

### Backend work

- Goods Receipt fields for MVP:
  - Receipt number
  - Purchase order
  - Receipt date
  - Lines with PO line, received quantity, and notes
- Allow receipts only for approved POs.
- Prevent receiving more than ordered quantity.
- Update PO receiving status: Open, Partially Received, Fully Received.

### Frontend work

- List approved POs available to receive.
- Receipt form based on PO lines.
- Display ordered, previously received, remaining, and new receipt quantities.
- Receipt detail page.

### Database work

- Add `GoodsReceipts` and `GoodsReceiptLines` tables.
- Add indexes for receipt number and PO.
- Add migration.

### Tests to add

- Quantity validation tests.
- Partial and full receipt tests.
- API receive tests.
- Frontend receipt form tests.

### Commands to run

```powershell
dotnet ef migrations add AddGoodsReceipts --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] Goods can be received against approved POs.
- [ ] Over-receipt is blocked.
- [ ] PO receiving status updates correctly.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add goods receipt workflow`

## 9. AP Voucher Module

### Objective

Create accounts payable vouchers from received goods and vendor invoice details.

### Checklist

- [ ] Add AP Voucher aggregate.
- [ ] Add voucher creation and approval use cases.
- [ ] Add API endpoints.
- [ ] Add frontend voucher workflow.
- [ ] Add database migration.
- [ ] Add tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/AccountsPayable/`
- `src/backend/ProcurePay.Application/AccountsPayable/Vouchers/`
- `src/backend/ProcurePay.Api/Controllers/ApVouchersController.cs`
- `src/frontend/procurepay-web/src/features/apVouchers/`
- `tests/ProcurePay.Application.Tests/AccountsPayable/`
- `tests/ProcurePay.Api.Tests/AccountsPayable/`

### Backend work

- AP Voucher fields for MVP:
  - Voucher number
  - Vendor
  - Vendor invoice number
  - Invoice date
  - Due date
  - Status: Draft, Approved, Posted, Cancelled
  - Lines linked to receipt lines
  - Amounts
- Validate vendor invoice number uniqueness per vendor.
- Validate that receipt lines are not over-vouchered.

### Frontend work

- Voucher list by status.
- Create voucher from received PO/receipt.
- Enter vendor invoice details.
- Approve or cancel voucher.
- Detail page with matching data.

### Database work

- Add `ApVouchers` and `ApVoucherLines` tables.
- Add unique index for vendor and vendor invoice number.
- Add migration.

### Tests to add

- Duplicate invoice tests.
- Receipt matching tests.
- Voucher workflow tests.
- Frontend voucher form tests.

### Commands to run

```powershell
dotnet ef migrations add AddApVouchers --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] Vouchers can be created from receipt data.
- [ ] Duplicate vendor invoices are rejected.
- [ ] Over-vouchering is blocked.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add ap voucher workflow`

## 10. Voucher Posting and GL Entries

### Objective

Post approved AP vouchers and create simple general ledger entries.

### Checklist

- [ ] Add GL account and journal entry entities.
- [ ] Add voucher posting use case.
- [ ] Add posting API endpoint.
- [ ] Add frontend posting action and GL entry view.
- [ ] Add database migration.
- [ ] Add tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/GeneralLedger/`
- `src/backend/ProcurePay.Application/GeneralLedger/`
- `src/backend/ProcurePay.Application/AccountsPayable/Vouchers/PostVoucher/`
- `src/backend/ProcurePay.Api/Controllers/GeneralLedgerController.cs`
- `src/frontend/procurepay-web/src/features/generalLedger/`
- `tests/ProcurePay.Application.Tests/GeneralLedger/`

### Backend work

- Add minimal chart of accounts:
  - Inventory or expense account
  - Accounts payable account
  - Cash account for later payments
- Posting creates balanced journal entries:
  - Debit inventory/expense
  - Credit accounts payable
- Prevent posting a voucher twice.
- Store posted timestamp and posted by user placeholder.

### Frontend work

- Add post action on approved voucher.
- Show posting result and journal entry details.
- Add GL entries list filtered by source document.

### Database work

- Add `GlAccounts`, `JournalEntries`, and `JournalEntryLines`.
- Add source document references.
- Seed minimal chart of accounts.
- Add migration.

### Tests to add

- Balanced journal entry tests.
- Double-posting prevention tests.
- Voucher status transition tests.
- API posting tests.

### Commands to run

```powershell
dotnet ef migrations add AddGeneralLedgerPosting --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] Approved vouchers can be posted.
- [ ] Posting creates balanced GL entries.
- [ ] Posted vouchers cannot be posted again.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: post vouchers to general ledger`

## 11. Vendor Payment Module

### Objective

Pay posted AP vouchers and create cash/payment GL entries.

### Checklist

- [ ] Add vendor payment aggregate.
- [ ] Add payment creation and posting use cases.
- [ ] Add API endpoints.
- [ ] Add frontend payment workflow.
- [ ] Add database migration.
- [ ] Add tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/AccountsPayable/Payments/`
- `src/backend/ProcurePay.Application/AccountsPayable/Payments/`
- `src/backend/ProcurePay.Api/Controllers/VendorPaymentsController.cs`
- `src/frontend/procurepay-web/src/features/vendorPayments/`
- `tests/ProcurePay.Application.Tests/AccountsPayable/Payments/`
- `tests/ProcurePay.Api.Tests/AccountsPayable/Payments/`

### Backend work

- Payment fields for MVP:
  - Payment number
  - Vendor
  - Payment date
  - Payment method
  - Reference number
  - Applied vouchers and amounts
- Allow payments only for posted unpaid vouchers.
- Support full payment first; partial payment can be deferred unless simple.
- Posting creates:
  - Debit accounts payable
  - Credit cash

### Frontend work

- List unpaid vouchers by vendor.
- Create payment form.
- Apply payment to one or more vouchers.
- Show payment detail and related GL entries.

### Database work

- Add `VendorPayments` and `VendorPaymentApplications`.
- Add payment status fields.
- Add migration.

### Tests to add

- Payment eligibility tests.
- Full payment application tests.
- Payment GL posting tests.
- Frontend payment form tests.

### Commands to run

```powershell
dotnet ef migrations add AddVendorPayments --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] Posted vouchers can be paid.
- [ ] Paid vouchers are no longer listed as unpaid.
- [ ] Payment posting creates balanced GL entries.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add vendor payment workflow`

## 12. Authentication and Authorization

### Objective

Add MVP authentication and role-based authorization suitable for local learning and future Azure hosting.

### Checklist

- [ ] Add user identity model or integrate ASP.NET Core Identity.
- [ ] Add login endpoint.
- [ ] Add JWT authentication.
- [ ] Add role policies.
- [ ] Protect backend endpoints.
- [ ] Add frontend login and auth state.
- [ ] Add tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/Users/`
- `src/backend/ProcurePay.Application/Identity/`
- `src/backend/ProcurePay.Infrastructure/Identity/`
- `src/backend/ProcurePay.Api/Controllers/AuthController.cs`
- `src/frontend/procurepay-web/src/features/auth/`
- `src/frontend/procurepay-web/src/api/authClient.ts`
- `tests/ProcurePay.Api.Tests/Auth/`

### Backend work

- Add users and roles:
  - Admin
  - Buyer
  - Receiver
  - AP Clerk
  - Approver
- Add JWT issuing endpoint.
- Add authorization policies for write actions.
- Seed a local admin user from environment variables.

### Frontend work

- Login page.
- Authenticated layout.
- Store token safely for MVP, preferably in memory with refresh strategy deferred, or local storage with clear documentation of tradeoffs.
- Hide or disable actions based on role.

### Database work

- Add identity tables.
- Add user-role seed data.
- Add migration.

### Tests to add

- Login success/failure tests.
- Protected endpoint tests.
- Role policy tests.
- Frontend login form tests.

### Commands to run

```powershell
dotnet ef migrations add AddIdentity --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] Users can log in locally.
- [ ] Protected endpoints reject anonymous requests.
- [ ] Role-based policies protect key actions.
- [ ] Frontend handles authenticated and unauthenticated states.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add authentication and authorization`

## 13. Audit Logs and Error Handling

### Objective

Add consistent audit logging, user-facing error handling, and diagnostics across the application.

### Checklist

- [ ] Add audit log entity.
- [ ] Capture create, update, workflow transition, posting, and payment events.
- [ ] Standardize API problem details.
- [ ] Add frontend error surfaces.
- [ ] Add correlation IDs.
- [ ] Add tests.

### Files/folders to create or modify

- `src/backend/ProcurePay.Domain/Auditing/`
- `src/backend/ProcurePay.Application/Auditing/`
- `src/backend/ProcurePay.Infrastructure/Auditing/`
- `src/backend/ProcurePay.Api/Middleware/`
- `src/frontend/procurepay-web/src/components/errors/`
- `src/frontend/procurepay-web/src/features/auditLogs/`
- `tests/ProcurePay.Application.Tests/Auditing/`
- `tests/ProcurePay.Api.Tests/ErrorHandling/`

### Backend work

- Add audit service interface in Application.
- Implement audit persistence in Infrastructure.
- Capture current user, action, entity name, entity id, timestamp, and summary.
- Return standardized validation, not found, conflict, and unexpected error responses.

### Frontend work

- Add reusable API error handling.
- Add form-level and field-level error rendering.
- Add audit log view for admins.
- Add empty, loading, and failed states to key screens.

### Database work

- Add `AuditLogs` table.
- Add migration.

### Tests to add

- Audit creation tests.
- Error mapping tests.
- API problem details tests.
- Frontend error display tests.

### Commands to run

```powershell
dotnet ef migrations add AddAuditLogs --project .\src\backend\ProcurePay.Infrastructure --startup-project .\src\backend\ProcurePay.Api
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm run build
npm test
```

### Definition of done

- [ ] Key business actions write audit logs.
- [ ] API errors are consistent.
- [ ] Frontend displays errors clearly.
- [ ] Tests pass.
- [ ] This phase can be committed independently.

Recommended commit message: `feat: add audit logs and standardized errors`

## 14. Testing Strategy

### Objective

Strengthen automated testing and document the testing pyramid for ongoing development.

### Checklist

- [ ] Document test categories.
- [ ] Add missing high-value tests.
- [ ] Add integration test database strategy.
- [ ] Add frontend test conventions.
- [ ] Add coverage reporting if useful.
- [ ] Add CI-ready test commands.

### Files/folders to create or modify

- `docs/testing-strategy.md`
- `tests/ProcurePay.Application.Tests/`
- `tests/ProcurePay.Api.Tests/`
- `src/frontend/procurepay-web/src/**/*.test.tsx`
- `.github/workflows/` if CI starts in this phase

### Backend work

- Separate fast unit tests from API integration tests.
- Use EF Core InMemory or SQLite for application tests where appropriate.
- Use SQL Server container tests only for persistence behavior that needs real SQL Server.

### Frontend work

- Standardize React Testing Library patterns.
- Add tests for important workflows:
  - Vendor create/edit
  - Item create/edit
  - PO line editing
  - Voucher posting action
  - Payment workflow

### Database work

- Document migration testing.
- Add test data builders for business workflows.

### Tests to add

- Fill gaps found in prior phases.
- Add regression tests for known bug-prone workflow transitions.

### Commands to run

```powershell
dotnet test .\ProcurePayErp.sln --collect:"XPlat Code Coverage"
cd .\src\frontend\procurepay-web
npm run build
npm test -- --coverage
```

### Definition of done

- [ ] Testing strategy is documented.
- [ ] Critical workflows have automated tests.
- [ ] Test commands are repeatable locally and CI-ready.
- [ ] This phase can be committed independently.

Recommended commit message: `test: document and expand testing strategy`

## 15. Azure Deployment and CI/CD

### Objective

Prepare the app for Azure deployment with repeatable CI/CD, environment configuration, and production-minded operational settings.

### Checklist

- [ ] Choose Azure App Service or Azure Container Apps deployment path.
- [ ] Add CI workflow for restore, build, test, and frontend build.
- [ ] Add deployment workflow or documented deployment steps.
- [ ] Add production configuration guidance.
- [ ] Add database migration deployment approach.
- [ ] Add health checks and logging notes.

### Files/folders to create or modify

- `.github/workflows/ci.yml`
- `.github/workflows/deploy.yml` or `docs/azure-deployment.md`
- `src/backend/ProcurePay.Api/appsettings.Production.json`
- `src/frontend/procurepay-web/.env.production.example`
- `docker-compose.yml`
- `README.md`

### Backend work

- Configure production-safe logging.
- Configure CORS from environment variables.
- Configure JWT settings from secure environment variables.
- Add health endpoint details useful for Azure probes.

### Frontend work

- Support production API base URL.
- Build static assets for deployment.
- Document frontend hosting option:
  - Same container behind API gateway
  - Azure Static Web Apps
  - Container App

### Database work

- Plan Azure SQL provisioning.
- Document connection string management.
- Decide migration strategy:
  - Manual migration command during learning
  - CI/CD migration job later
- Avoid automatic destructive migrations at runtime.

### Tests to add

- CI workflow must run:
  - `dotnet restore`
  - `dotnet build`
  - `dotnet test`
  - `npm ci`
  - `npm run build`
  - `npm test`

### Commands to run

```powershell
dotnet restore .\ProcurePayErp.sln
dotnet build .\ProcurePayErp.sln
dotnet test .\ProcurePayErp.sln
cd .\src\frontend\procurepay-web
npm ci
npm run build
npm test
```

### Definition of done

- [ ] CI validates backend and frontend.
- [ ] Azure deployment path is documented.
- [ ] Production configuration uses environment variables and secrets.
- [ ] Database migration strategy is documented.
- [ ] This phase can be committed independently.

Recommended commit message: `ci: add azure-ready deployment plan`

## Final MVP Acceptance Criteria

- [ ] A user can log in.
- [ ] A user can create vendors and items.
- [ ] A user can create and approve a purchase order.
- [ ] A user can receive goods against the purchase order.
- [ ] A user can create an AP voucher from the receipt.
- [ ] A user can post the voucher and create balanced GL entries.
- [ ] A user can pay the vendor and create payment GL entries.
- [ ] Key actions are audited.
- [ ] Validation and errors are handled consistently.
- [ ] Backend and frontend tests pass.
- [ ] The app can run locally with Docker Compose.
- [ ] The app has an Azure-ready deployment path.
