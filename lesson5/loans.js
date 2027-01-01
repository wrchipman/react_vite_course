const LOAN_DAYS = 14;
const dueText = (title) => `${title} is due in ${LOAN_DAYS} days`;
// Fix: dueText was missing from the export list.
export { LOAN_DAYS, dueText };
