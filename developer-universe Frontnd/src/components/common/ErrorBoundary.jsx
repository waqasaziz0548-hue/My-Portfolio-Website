import { Component } from 'react';
export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="center-screen" role="alert">
        <h1>Something went off course</h1>
        <p className="muted">An unexpected error occurred while rendering this page.</p>
        <button className="btn btn-primary" onClick={() => window.location.assign('/')}>Return to Universe</button>
      </div>
    );
  }
}
