const publicView = (account) => {
  const { password, ...rest } = account;
  return rest;
};

const welcome = (greeting, ...names) => greeting + " " + names.join(", ");

const account = { user: "kim", password: "x1", plan: "free" };
console.log(publicView(account));
console.log(account.password);
console.log(welcome("Hi", "Kim", "Lu"));
