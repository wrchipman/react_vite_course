import { useState } from "react";

type Contact = {
  id: number;
  name: string;
  city: string;
  favorite: boolean;
};

const contacts: Contact[] = [
  { id: 1, name: "Priya", city: "Leeds", favorite: true },
  { id: 2, name: "Omar", city: "Tucson", favorite: false },
  { id: 3, name: "Grace", city: "Leeds", favorite: false },
  { id: 4, name: "Mateo", city: "Quito", favorite: true },
  { id: 5, name: "Hana", city: "Tucson", favorite: true },
  { id: 6, name: "Ben", city: "Cork", favorite: false },
];

export default function ContactFinder() {
  const [query, setQuery] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const wanted = query.trim().toLowerCase();
  const shown = contacts
    .filter(
      (contact) =>
        contact.name.toLowerCase().includes(wanted) ||
        contact.city.toLowerCase().includes(wanted),
    )
    .filter((contact) => !favoritesOnly || contact.favorite)
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <h2>Contacts</h2>
      <label>
        Search name or city
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <label>
        <input
          type="checkbox"
          checked={favoritesOnly}
          onChange={(e) => setFavoritesOnly(e.target.checked)}
        />
        Favorites only
      </label>
      {shown.length === 0 && <p>Nobody matches.</p>}
      <ul>
        {shown.map((contact) => (
          <li key={contact.id}>
            {contact.name}, {contact.city}
          </li>
        ))}
      </ul>
    </>
  );
}
