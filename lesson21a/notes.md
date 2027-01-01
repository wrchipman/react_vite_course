# Lesson 21a solutions

- RowingTimer.tsx: Rowing Timer.
- UndoSend.tsx: Undo the Message.
- CupCounter.tsx: Repair the Cup Counter. The count was in a ref, so no render followed a click.

## Ref or State

1. Unread count on an icon: state, it is on the screen.
2. Draft save timer ID: ref, nobody sees it.
3. Password shown or hidden: state, the screen changes.
4. Press count sent in a report: ref, never displayed.
5. Text in a text box: state, a controlled box draws it.
