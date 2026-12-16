function duplicateCount(text){
  const normal = text.toLowerCase();
  const counts = {};
  for (const char of normal){
    if (counts[char] === undefined){
      counts[char] = 1;
    }
    else {
      counts[char] += 1;
    }
  }
  let repeatedKinds = 0;

for (const frequency of Object.values(counts)) {
  if (frequency > 1) {
    repeatedKinds += 1;
  }
}

return repeatedKinds;
}
console.log(duplicateCount("mafault"));