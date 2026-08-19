// Lesson 22 — Practice: Replace any With Proper Types or unknown + Guard
// Reference only — demonstrates the decision rule on three examples.

// Example 1: a known, specific shape — replace any with a concrete type.
// Before: function getFullName(user: any) { return `${user.first} ${user.last}`; }
interface NameParts {
  first: string;
  last: string;
}
function getFullName(user: NameParts): string {
  return `${user.first} ${user.last}`;
}

// Example 2: data from an external source with an unknown shape at compile
// time — replace any with unknown, then narrow with a type guard.
// Before: function parseConfig(raw: any) { return raw.timeout * 1000; }
interface AppConfig {
  timeout: number;
}
function isAppConfig(value: unknown): value is AppConfig {
  return (
    typeof value === "object" &&
    value !== null &&
    "timeout" in value &&
    typeof (value as AppConfig).timeout === "number"
  );
}
function parseConfig(raw: unknown): number {
  if (!isAppConfig(raw)) {
    throw new Error("Invalid config shape");
  }
  return raw.timeout * 1000;
}

// Example 3: a caught error — TypeScript already types catch variables as
// unknown under strict mode, so the fix is a guard before accessing
// .message, not a cast back to any.
function describeError(err: unknown): string {
  if (err instanceof Error) {
    return err.message;
  }
  return "An unknown error occurred";
}

export { getFullName, parseConfig, describeError };
