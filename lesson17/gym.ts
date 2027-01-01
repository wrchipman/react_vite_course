interface Member {
  name: string;
  visits: number;
  plan: "day" | "month";
  coach?: string;
}

const members: Member[] = [
  // visits is counted with arithmetic, so text is refused
  { name: "Ines", visits: 12, plan: "month" },
  // only the two real plans are allowed
  { name: "Theo", visits: 3, plan: "day" },
];

function coachName(member: Member): string {
  // coach may be missing, and the function promises text
  if (member.coach) return member.coach;
  return "none";
}

// a misspelled property would have printed undefined
console.log(members.map(coachName), members[0].visits);
