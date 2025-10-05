function initCounter() {
    let counter = 0;
    let innerCounter = function () {
        return ++counter;
    };
    return innerCounter;
} 

let counter1 = initCounter();

let counter2 = initCounter(); 

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter1()); // 3

console.log(counter2()); // 1
console.log(counter2()); // 2
console.log(counter2()); // 3