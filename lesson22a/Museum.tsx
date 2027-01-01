import { useState } from "react";
import { BrowserRouter, Link, NavLink, Outlet, Route, Routes } from "react-router";

const exhibits = ["Steam engines", "Old maps", "Clocks"];

function Layout() {
  return (
    <>
      <h1>Harbor Museum</h1>
      <nav>
        <NavLink to="/">Home</NavLink> <NavLink to="/exhibits">Exhibits</NavLink>{" "}
        <NavLink to="/visit">Visit</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export default function Museum() {
  const [tickets, setTickets] = useState(0);

  const exhibitList = (
    <ul>
      {exhibits.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );

  return (
    <BrowserRouter>
      <style>{`a.active { font-weight: bold }`}</style>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<p>Welcome</p>} />
          <Route path="exhibits" element={exhibitList} />
          <Route
            path="visit"
            element={
              <button onClick={() => setTickets(tickets + 1)}>
                Tickets: {tickets}
              </button>
            }
          />
          <Route
            path="*"
            element={
              <p>
                No such page. <Link to="/">Home</Link>
              </p>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
