import { NavLink, Outlet } from 'react-router-dom'

const modules = [
  { label: 'Dashboard', to: '/' },
  { label: 'Vendors', to: '/vendors' },
  { label: 'Items', to: '/items' },
  { label: 'Purchase Orders', to: '/purchase-orders' },
]

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">ProcurePay ERP</p>
          <h1>Purchase-to-Pay Workspace</h1>
        </div>
        <div className="environment-pill">Learning MVP</div>
      </header>

      <nav className="module-nav" aria-label="Primary navigation">
        {modules.map((module) => (
          <NavLink
            className={({ isActive }) => (isActive ? 'active' : undefined)}
            end={module.to === '/'}
            key={module.to}
            to={module.to}
          >
            {module.label}
          </NavLink>
        ))}
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
