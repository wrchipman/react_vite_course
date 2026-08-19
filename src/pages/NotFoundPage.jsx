import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div>
      <h1>Page Not Found</h1>
      <p>We couldn't find the page you were looking for.</p>
      <Link to="/">Back to Watchlist</Link>
    </div>
  );
}

export default NotFoundPage;
