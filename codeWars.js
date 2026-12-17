//The Set method only stores unique values

function distinct(a) {
  const sorted = [...new Set(a)];
  return sorted;
}
console.log(distinct([1, 2, 2, 3, 4, 1, 5, 2]));