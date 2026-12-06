function longestCommonPrefix(strs) {
  let result = "";

  for (let i = 0; i < strs[0].length; i++) {
    let char = strs[0][i];

    for (let j = 1; j < strs.length; j++) {
      if (strs[j][i] !== char) {
        return result;
      }
    }

    result += char;
  }

  return result;
}

// Ex 1
console.log(longestCommonPrefix(["flower", "flow", "flight"]));

// Ex 2
console.log(longestCommonPrefix(["dog", "racecar", "car"]));
