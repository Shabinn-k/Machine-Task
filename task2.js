function replaceVowels(sentence, char) {

  const vowels = "aeiouAEIOU"; 
  const firstChar = char.toLowerCase();
  const words = sentence.split(" ");
  let result = "";

  for (let word of words) {
    if (word[0].toLowerCase() === firstChar) {
      let newWord = "";
      for (let letter of word) {
        if (vowels.includes(letter)) {
          newWord += "*";
        } else {
          newWord += letter;
        }
      }
      result += newWord + " ";
    } else {
      result += word + " ";
    }
  }
  
  return result.trim();
}
console.log(replaceVowels("apple and apricot are amazing", "a"));