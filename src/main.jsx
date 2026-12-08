import { Component } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="in" style={{ padding: '24px 14px' }}>
          <div className="box">
            <h2 style={{ marginTop: 0 }}>Something went wrong</h2>
            <p className="mu">Please reload the page to reset the view.</p>
            <pre className="qpre">{String(this.state.error?.message || this.state.error)}</pre>
            <button type="button" className="btn" onClick={() => location.reload()}>
              Reload AptiPrep
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
)
