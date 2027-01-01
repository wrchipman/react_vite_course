// prices.js says "export default" for ticket (no braces)
// and "export const" for ADULT (braces).
import ticket from "./prices.js";
import { ADULT } from "./prices.js";

console.log(ticket("Adult", ADULT));
