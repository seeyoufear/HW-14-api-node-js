// ARRAYS

let numbersArray: number[] = [10,20,30];
console.log(numbersArray);
console.log(numbersArray.length);

let twoStringsArray: string[] = ["Cat", "Says"];
twoStringsArray.push("Miau");
console.log(twoStringsArray);

let threeStringArray: string[] =  ["Cat", "Drinks", "Milk"];
threeStringArray.pop();
console.log(threeStringArray);
console.log(threeStringArray.length);

let emptyNumbersArray: number[] = [];
emptyNumbersArray.push(1);
console.log(emptyNumbersArray);
emptyNumbersArray.push(2);
console.log(emptyNumbersArray);


// LOOPS

const fiveNumbersLoop1: number[] = [1,2,3,4,5];
for (let i =0; i < fiveNumbersLoop1.length; i++) {
    console.log(fiveNumbersLoop1[i]);
}

const fiveNumbersLoop2: number[] = [5,4,3,2,1];
let sum =0;
for (let i =0; i < fiveNumbersLoop2.length; i++) {
    sum += fiveNumbersLoop2[i];
}
console.log(sum);

const threeNumbersLoop: number[] = [2,4,6];
let doubledNumbersLoop: number[] = [];
for (let i =0; i < threeNumbersLoop.length; i++) {
    doubledNumbersLoop.push(threeNumbersLoop[i] * 2);
}
console.log(doubledNumbersLoop);

const threeNumbersLoop2: number[] = [5,6,7];
for (let i = threeNumbersLoop2.length - 1; i >= 0; i--) {
    console.log(threeNumbersLoop2[i]);
}

// INTERVIEW TASKS

// Find max number
const numbersArray2: number[] = [1,5,0,-29,0.5,100,100.5];
let maxNum = 0;
for (let i =0; i < numbersArray2.length; i++) {
    if (maxNum < numbersArray2[i]) maxNum = numbersArray2[i];
}
console.log(maxNum);

// Find min number
const numbersArray3: number[] = [1,5,0,-29,0.5,100,100.5];
let minNum = 0;
for (let i =0; i < numbersArray3.length; i++) {
    if (minNum > numbersArray3[i]) minNum = numbersArray3[i];
}
console.log(minNum);

// Count number of even numbers
const numbersArray4: number[] = [1,5,0,-29,0.5,100,100.5];
let evenCount = 0;
for (let i =0; i < numbersArray4.length; i++) {
    if (numbersArray4[i] % 2 === 0) {
        evenCount++;
    }
}
console.log(evenCount);

// Find only positive numbers
const numbersArray5: number[] = [1,5,0,-29,0.5,100,100.5];
const positiveNumbers: number[] = [];
for (let i =0; i < numbersArray5.length; i++) {
    if (numbersArray5[i] > 0) positiveNumbers.push(numbersArray5[i]);
}
console.log(positiveNumbers);