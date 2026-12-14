function divisibleBy(numbers, divisor){
    return numbers.filter(number => number % divisor === 0);
}
console.log(divisibleBy([13, 2, 3, 23, 12, 34], 3));