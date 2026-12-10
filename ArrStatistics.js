let numbers = [1, 35, 46, 74, 23]
function arrayStats(numbers){
    if (numbers.length === 0){
        return {sum: 0, average: 0, min: null, max: null}
    }
    let sum = numbers.reduce((acc, elem) => acc + elem, 0);
    let min = numbers[0];
    let max = numbers[0];
    for (const value of numbers){
        if (value < min){
            min = value;
        }if (value > max){
            max = value;
        }
    }
    let average = sum / numbers.length;
    average = Math.round(average * 100) /100;
    return {sum: sum,
         min: min, 
         max: max, 
         average: average};
}
console.log(arrayStats(numbers));
    
