import { Link } from "react-router-dom";

// React Router: shown for any unknown URL (path="*")
function NotFound() {
  return (
    <div className="empty-state">
      <h1>Page not found</h1>
      <p className="muted">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="button">
        Back to home
      </Link>
    </div>
  );
}

export default NotFound;
