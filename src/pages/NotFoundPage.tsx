import { Link } from "react-router";

function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <Link to="/">Back to the watchlist</Link>
    </>
  );
}

export default NotFoundPage;
