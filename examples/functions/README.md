# Functions

Name a piece of work, give it inputs and get a result back.

A function lists its parameters with their types, and `returns` gives the type of its result. `return` ends the function with that value. A function with no `returns` gives back nothing.

A parameter can have a default value, as `greeting` has: a call can leave it out, or name it, as in `greet("Ballerina", greeting = "Welcome")`.

A rest parameter (`int... numbers`) takes any number of values, which the function sees as a list (`int[]`).

`main` is where the program starts: **Run** calls it.

## Try it in the editor

Open **About this project**: it lists the functions this file declares, with their parameters and return types. Then press **+** after the last statement in `main` and type `add`: the palette offers the function with its parameters, and writes `int addResult = add(0, 0);`, its result kept in a variable of its return type. Change the arguments, and use `addResult` (for example `io:println(addResult);`): a variable never used is an error.

## Output

```
5
Hello, Ballerina!
Welcome, Ballerina!
again
again
10
```
