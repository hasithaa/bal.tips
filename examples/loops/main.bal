import ballerina/io;

public function main() {
    // `foreach` runs its block once for each member of a list.
    string[] fruits = ["apple", "banana", "cherry"];
    foreach string fruit in fruits {
        io:println(fruit);
    }

    // `0 ..< 4` is the range 0, 1, 2, 3.
    int sum = 0;
    foreach int i in 0 ..< 4 {
        sum += i;
    }
    io:println("sum: ", sum);

    // `while` repeats while its condition is true.
    int n = 1;
    while n < 50 {
        n *= 3;
    }
    io:println("n: ", n);

    // `continue` skips to the next round; `break` leaves the loop.
    foreach int k in 1 ... 10 {
        if k % 2 == 0 {
            continue;
        }
        if k > 7 {
            break;
        }
        io:println("odd: ", k);
    }
}
