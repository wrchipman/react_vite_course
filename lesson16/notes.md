# Lesson 16 sample answers

- Update queue: the changes React is holding for one piece of state until it renders again.
- Updater function: a function you give the setter, which gets the latest waiting value and returns the next.
- Pure updater: one that only works from what it is given and leaves everything else as it was.

## Why setFilter and setSortBy stay as plain values

The new value is whatever was picked in the dropdown. It does not depend on the old one.
