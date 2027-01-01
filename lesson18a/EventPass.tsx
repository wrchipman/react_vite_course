export interface Pass {
  id: number;
  name: string;
  day: "Friday" | "Saturday";
  seat?: number;
  vip?: boolean;
}

interface EventPassProps {
  pass: Pass;
}

export function EventPass({ pass }: EventPassProps) {
  const { name, day, seat, vip = false } = pass;

  return (
    <li>
      <strong>{name}</strong> - {day}
      {seat !== undefined && <span> - seat {seat}</span>}
      {vip && <span> - VIP</span>}
    </li>
  );
}

interface PassListProps {
  passes: Pass[];
}

export default function PassList({ passes }: PassListProps) {
  return (
    <ul>
      {passes.map((pass) => (
        <EventPass key={pass.id} pass={pass} />
      ))}
    </ul>
  );
}
