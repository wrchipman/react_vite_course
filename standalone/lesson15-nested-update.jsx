// Lesson 15 — Standalone Practice: Nested State Update
// Reference only — never imported into the actual Watchlist app.

import { useState } from "react";

const initialProfile = {
  name: "Alex Rivera",
  address: {
    street: "123 Main St",
    city: "Springfield",
  },
};

export default function NestedUpdateDemo() {
  const [profile, setProfile] = useState(initialProfile);

  const updateCity = (newCity) => {
    // Spread at both levels: outer spread preserves name and the address
    // object reference conceptually, inner spread preserves street while
    // overriding only city. A single-level spread here would silently
    // replace the entire address object, wiping out street.
    setProfile((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        city: newCity,
      },
    }));
  };

  return (
    <div>
      <p>{profile.name}</p>
      <p>
        {profile.address.street}, {profile.address.city}
      </p>
      <button onClick={() => updateCity("Shelbyville")}>
        Move to Shelbyville
      </button>
    </div>
  );
}
