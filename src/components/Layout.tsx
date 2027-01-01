import { NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/">Watchlist</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export default Layout;
