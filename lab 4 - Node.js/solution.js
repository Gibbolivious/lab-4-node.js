// Problem 1
function checkVariable(input) {
    switch (typeof input) {
        case "string":
            return "string";
        case "number":
            return "number";
        case "boolean":
            return "boolean";
        case "bigint":
            return "bigint";
        case "undefined":
            return "undefined";
        case "object":
            return "object"; // handles object and null
        default:
            return "unknown";
    }
}

// Test
console.log(checkVariable("hello"));
console.log(checkVariable(10));
console.log(checkVariable(true));
console.log(checkVariable(null));


// Problem 2
function generateIDs(count) {
    let ids = [];

    for (let i = 0; i < count; i++) {
        if (i === 5) {
            continue;
        }
        ids.push(`ID-${i}`);
    }

    return ids;
}

// Test
console.log(generateIDs(7));


// Problem 3
function calculateTotal(...numbers) {

    if (!numbers.every(num => typeof num === "number")) {
        throw new TypeError("Invalid input: All arguments must be numbers");
    }

    return numbers.reduce((sum, num) => sum + num, 0);
}

// Test
console.log(calculateTotal(1, 2, 3, 4));


// Problem 4
function getTopScorers(playerList) {

    return playerList
        .slice(0, 10)
        .filter(player => player.score > 8)
        .map(player => player.name)
        .join(", ");
}

// Test
const players = [
    {name: "Alice", score: 10},
    {name: "Bob", score: 5},
    {name: "Charlie", score: 9},
    {name: "Dave", score: 12}
];

console.log(getTopScorers(players));


// Problem 5
class Item {

    #discount = 0.1;

    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    get finalPrice() {
        return this.price - (this.price * this.#discount);
    }
}

// Test
const item1 = new Item("Laptop", 1000);
console.log(item1.finalPrice);


// Problem 6
function safeDivide(a, b) {

    try {

        if (b === 0) {
            throw new Error("Cannot divide by zero");
        }

        return a / b;

    } catch (error) {

        return error.message;

    } finally {

        console.log("Operation attempted");
    }
}

// Test
console.log(safeDivide(10, 2));
console.log(safeDivide(10, 0));