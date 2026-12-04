import ballerina/io;

// A function takes typed parameters and says what it returns.
function add(int a, int b) returns int {
    return a + b;
}

// A parameter can have a default value.
function greet(string name, string greeting = "Hello") returns string {
    return greeting + ", " + name + "!";
}

// A function that returns nothing leaves out `returns`.
function printTwice(string text) {
    io:println(text);
    io:println(text);
}

// A rest parameter takes any number of values, as a list.
function total(int... numbers) returns int {
    int sum = 0;
    foreach int n in numbers {
        sum += n;
    }
    return sum;
}

public function main() {
    io:println(add(2, 3));
    io:println(greet("Ballerina"));
    io:println(greet("Ballerina", greeting = "Welcome"));
    printTwice("again");
    io:println(total(1, 2, 3, 4));
}
