function weekReport(days, goal) {
  let total = 0;
  let goalDays = 0;
  for (const steps of days) {
    total = total + steps;
    if (steps >= goal) {
      goalDays = goalDays + 1;
    }
  }
  return { total: total, goalDays: goalDays };
}

console.log(weekReport([4000, 9000, 7500], 7500));
console.log(weekReport([], 7500));
