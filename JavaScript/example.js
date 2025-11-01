let numbers = [10, 20, 30, 130, 40];

let maxNumber = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > maxNumber) {
    maxNumber = numbers[i]; 
  }
}

console.log(maxNumber);