const first = ["Noor", 41, "Harriers", "gold"];
const late = ["Ben", 58];

const report = (finisher) => {
  const [name, time, club = "unattached"] = finisher;
  return name + " " + time + " " + club;
};

console.log(report(first));
console.log(report(late));
