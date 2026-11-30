import { Component } from "react";
import { Link } from "react-router-dom";

// Error boundary: has to be a class component, there is no hook for this yet
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // Switches to the fallback UI when a child throws while rendering
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // A good place to log errors
  componentDidCatch(error, info) {
    console.error("Page crashed:", error, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="empty-state">
          <h1>Something went wrong</h1>
          <p className="muted">This page ran into a problem. You can try again or go back home.</p>
          <div className="button-row">
            <button onClick={this.handleRetry}>Try again</button>
            <Link to="/" className="button secondary">
              Go home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
