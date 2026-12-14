//g stands for global which replaces all the occurence and not just the first one
//i stands for case insensitive it removes the uppercase vowels also

function disemvowel(str) {
  return str.replace(/[aeiou]/gi, "");
}
console.log(disemvowel("Hello Gabriel"));
console.log(disemvowel("This is the GYM"));