import { useState } from "react";

function Profile() {
  const [profile, setProfile] = useState({
    name: "Sam Rivera",
    visits: 0,
    address: { city: "Lakeside", street: "12 Elm Street" },
  });

  const checkIn = () => setProfile({ ...profile, visits: profile.visits + 1 });
  const changeCity = (e) =>
    setProfile({
      ...profile,
      address: { ...profile.address, city: e.target.value },
    });

  return (
    <div>
      <p>
        {profile.name}, {profile.visits} visit(s), {profile.address.street},{" "}
        {profile.address.city}
      </p>
      <button onClick={checkIn}>Check in</button>
      <input value={profile.address.city} onChange={changeCity} />
    </div>
  );
}

export default Profile;
