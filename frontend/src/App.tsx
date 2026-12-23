import { useEffect, useState } from 'react'
import './App.css'

type ApiStatus = 'checking' | 'ok' | 'unreachable'

function App() {
  const [status, setStatus] = useState<ApiStatus>('checking')

  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((body: { status: string }) =>
        setStatus(body.status === 'ok' ? 'ok' : 'unreachable'),
      )
      .catch(() => setStatus('unreachable'))
  }, [])

  return (
    <section id="center">
      <div>
        <h1>RFP Brain</h1>
        <p>
          API status: <code>{status}</code>
        </p>
      </div>
    </section>
  )
}

export default App
