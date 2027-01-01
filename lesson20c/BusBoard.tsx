import { useEffect, useState } from "react";

type Stop = "Harbor" | "Station";

const buses: Record<Stop, string> = {
  Harbor: "Bus 12 in 4 minutes",
  Station: "Bus 7 in 2 minutes",
};

const loadBus = (stop: Stop) =>
  new Promise<string>((resolve) => {
    const wait = stop === "Harbor" ? 1500 : 300;
    setTimeout(() => resolve(buses[stop]), wait);
  });

export default function BusBoard() {
  const [stop, setStop] = useState<Stop>("Harbor");
  const [loaded, setLoaded] = useState({ stop: "", bus: "" });

  useEffect(() => {
    let ignore = false;
    loadBus(stop).then((bus) => {
      if (!ignore) setLoaded({ stop, bus });
    });
    return () => {
      ignore = true;
    };
  }, [stop]);

  return (
    <div>
      <button onClick={() => setStop("Harbor")}>Harbor</button>
      <button onClick={() => setStop("Station")}>Station</button>
      <h2>{stop}</h2>
      <p>{loaded.stop === stop ? loaded.bus : "Loading"}</p>
    </div>
  );
}
