# Lesson 18a sample answers

- Props interface: a written list of the props a component takes and the type of each.
- Optional prop: one the caller may leave out, marked with ?.
- Default value: what a prop holds inside the component when none was passed.

## Why convert the badge before the card

The card imports the badge. A .tsx file cannot take a component from an untyped .jsx file, so the inner one goes first.
