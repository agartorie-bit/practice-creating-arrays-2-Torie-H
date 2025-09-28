let greetingsArray = new Array(7);
greetingsArray.fill("Hello");
console.log(greetingsArray);// Array of seven "Hello"

greetingsArray.fill("Hi", 0, 3);
console.log(greetingsArray);// Changed first three elements to "Hi"

let numbersArray = new Array(5);
for (let i = 0; i < numbersArray.length; i++) {
    numbersArray[i] = i * 10;
}
console.log(numbersArray);// [0, 10, 20, 30, 40]
