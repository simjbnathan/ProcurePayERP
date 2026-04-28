import { useEffect, useState } from 'react'
import { getHealth } from '../../shared/api/healthApi'

type ApiState = 'checking' | 'healthy' | 'unavailable'

const workflowSteps = [
  'Vendor',
  'Item',
  'Purchase Order',
  'Goods Receipt',
  'AP Voucher',
  'GL Posting',
  'Payment',
]

export function DashboardPage() {
  const [apiState, setApiState] = useState<ApiState>('checking')

  useEffect(() => {
    let isMounted = true

    getHealth()
      .then(() => {
        if (isMounted) {
          setApiState('healthy')
        }
      })
      .catch(() => {
        if (isMounted) {
          setApiState('unavailable')
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section className="dashboard-grid">
      <div className="panel panel-wide">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Current Slice</p>
            <h2>Frontend shell</h2>
          </div>
          <ApiStatus state={apiState} />
        </div>
        <p className="panel-copy">
          Phase 3 creates the React workspace, app layout, API client boundary, routing, and smoke
          tests. Business screens stay as placeholders until their vertical slices begin.
        </p>
      </div>

      <div className="panel">
        <p className="eyebrow">API Base URL</p>
        <code>{import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5157'}</code>
      </div>

      <div className="panel panel-wide">
        <p className="eyebrow">Purchase-to-Pay Flow</p>
        <ol className="workflow-list">
          {workflowSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ApiStatus({ state }: { state: ApiState }) {
  const label = {
    checking: 'Checking API',
    healthy: 'API healthy',
    unavailable: 'API unavailable',
  }[state]

  return <span className={`status status-${state}`}>{label}</span>
}
