import { useRef } from "react";
import type { Ref } from "react";

function ClinicField({ label, ref }: { label: string; ref: Ref<HTMLInputElement> }) {
  return (
    <label>
      {label}
      <input ref={ref} />
    </label>
  );
}

export default function ClinicForm() {
  const ownerRef = useRef<HTMLInputElement>(null);
  const petRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <ClinicField label="Owner" ref={ownerRef} />
      <ClinicField label="Pet" ref={petRef} />
      <button onClick={() => ownerRef.current?.focus()}>Edit owner</button>
      <button onClick={() => petRef.current?.focus()}>Edit pet</button>
    </div>
  );
}
