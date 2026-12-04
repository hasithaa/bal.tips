import ballerina/io;

public function main() {
    int temperature = 28;

    // The block runs only when the condition is true.
    if temperature > 25 {
        io:println("It is warm.");
    }

    // `else` runs when the condition is false.
    if temperature < 10 {
        io:println("Take a coat.");
    } else {
        io:println("No coat needed.");
    }

    // `else if` tries one condition after another; the first true one runs.
    if temperature >= 30 {
        io:println("Hot");
    } else if temperature >= 20 {
        io:println("Pleasant");
    } else {
        io:println("Cool");
    }
}
