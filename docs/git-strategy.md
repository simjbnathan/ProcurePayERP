# Git Strategy

This project uses a simple Git workflow for learning and clean history.

## Branches

- `main` is the stable branch.
- Each phase should be done on a short-lived branch.
- Branch names should describe the phase or task.

Examples:

```text
phase-2-backend-clean-architecture
phase-3-frontend-react-setup
fix-api-health-test
docs-update-readme
```

## Commit Style

Use small commits that describe one clear change.

Recommended format:

```text
type: short description
```

Common types:

- `chore`: setup, tooling, configuration
- `feat`: new application behavior
- `fix`: bug fix
- `test`: test-only changes
- `docs`: documentation changes
- `refactor`: code cleanup without behavior change

Examples:

```text
chore: add backend clean architecture projects
feat: add vendor crud module
test: add vendor validation tests
docs: add git strategy
```

## Phase Workflow

For each project phase:

1. Start from the latest `main`.
2. Create a phase branch.
3. Implement only that phase.
4. Run the required build and test commands.
5. Commit the phase.
6. Push the branch.
7. Merge to `main` after review.
8. Push `main`.

Example:

```powershell
git checkout main
git pull
git checkout -b phase-2-backend-clean-architecture

# make changes
# run tests/builds

git status
git add .
git commit -m "chore: add backend clean architecture projects"
git push -u origin phase-2-backend-clean-architecture
```

## Main Branch Rules

- Keep `main` working.
- Do not commit broken builds to `main`.
- Do not mix phases in one commit.
- Do not commit secrets, `.env` files, local database files, or generated build output.
- Keep business-module work out of setup commits.

## Before Each Commit

Run:

```powershell
git status
dotnet build .\ProcurePayErp.sln
```

When frontend code exists, also run:

```powershell
npm test
npm run build
```

## Recovery Basics

See what changed:

```powershell
git status
git diff
```

Undo an unstaged change to one file:

```powershell
git restore path/to/file
```

Unstage a file:

```powershell
git restore --staged path/to/file
```

Create a safety checkpoint:

```powershell
git stash push -m "work in progress before trying phase 2"
```

Bring it back:

```powershell
git stash pop
```

