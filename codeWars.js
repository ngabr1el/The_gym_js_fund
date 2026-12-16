const binaryArrayToNumber = arr => {
  let binaryToString = arr.join('');
  return parseInt(binaryToString, 2);
};
console.log(binaryArrayToNumber([1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1]));