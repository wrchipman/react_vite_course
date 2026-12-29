import { useState } from "react";

const startSongs = [
  { id: 1, title: "Night Drive" },
  { id: 2, title: "Paper Boats" },
  { id: 3, title: "Low Tide" },
];

function Playlist() {
  const [songs, setSongs] = useState(startSongs);
  const [draft, setDraft] = useState("");

  const addSong = (position) => {
    const title = draft.trim();
    if (title === "") return;
    const song = { id: Date.now(), title };
    setSongs([...songs.slice(0, position), song, ...songs.slice(position)]);
    setDraft("");
  };

  const removeSong = (id) => {
    setSongs(songs.filter((song) => song.id !== id));
  };

  return (
    <div>
      <input value={draft} onChange={(e) => setDraft(e.target.value)} />
      <button onClick={() => addSong(songs.length)}>Add to end</button>
      <button onClick={() => addSong(1)}>Play next</button>
      <ol>
        {songs.map((song) => (
          <li key={song.id}>
            {song.title}
            <button onClick={() => removeSong(song.id)}>Remove</button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Playlist;
