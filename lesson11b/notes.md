# Notes

- **Queue:** `Person` changed a variable declared outside it while rendering. StrictMode calls components twice in development, so the numbers came out as 2, 4, 6. The parent now passes each number as a prop.
- **Water:** the list lives in `Water`. `AddGlass` receives a function, `GlassCount` receives a number, and the number is calculated from the list.
