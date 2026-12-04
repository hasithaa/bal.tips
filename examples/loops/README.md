# Loops

Repeat a block with `foreach` and `while`.

`foreach` runs its block once for each member of a list, a map's values, a string's characters or a range. The loop variable has a type, here `string` and `int`.

`a ..< b` is the range from `a` up to but not including `b`; `a ... b` includes `b`.

`while` checks its `boolean` condition before each round and stops when it is `false`.

`continue` skips the rest of the block and starts the next round; `break` leaves the loop.

## Try it in the editor

Press **+** and choose **foreach**. It writes `foreach int item in [1, 2, 3] {` with the list selected and the helper open for an `int[]`: type `0 ..< 5` or the name of a list to loop over it instead. Until the block uses `item`, Ballerina reports it as an unused variable.

## Output

```
apple
banana
cherry
sum: 6
n: 81
odd: 1
odd: 3
odd: 5
odd: 7
```
