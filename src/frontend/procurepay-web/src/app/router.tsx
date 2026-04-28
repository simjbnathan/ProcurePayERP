import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from './AppShell'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { PlaceholderPage } from '../shared/components/PlaceholderPage'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <DashboardPage /> },
      {
        path: '/vendors',
        element: <PlaceholderPage title="Vendors" description="Vendor CRUD starts in Phase 5." />,
      },
      {
        path: '/items',
        element: <PlaceholderPage title="Items" description="Item CRUD starts in Phase 6." />,
      },
      {
        path: '/purchase-orders',
        element: (
          <PlaceholderPage
            title="Purchase Orders"
            description="Purchase order workflows start in Phase 7."
          />
        ),
      },
    ],
  },
])
