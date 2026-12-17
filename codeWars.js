//convert them to same case- .toLowerCase
//Sets removes the duplicates firsts
//.size then counts the number of what is left in the new set after the duplicates have been removed

function isPangram(string){
  let letters = string.toLowerCase().match(/[a-z]/g);
  return letters ? new Set(letters).size === 26 : false;
}
console.log(isPangram("We are here with: Kelvin, Anas, Gary, Frank, and Adhew"));