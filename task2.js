function replaceVowels(sentence, char) {

  const words = sentence.split(" ");
  const vowels = /[aeiou]/gi;
  const firstChar = char.toLowerCase();

  const updatedWords = words.map(word => {
    if (word[0].toLowerCase() === firstChar) {
      return word.replace(vowels, "*");
    }
    return word;
  });

  return updatedWords.join(" ");
}
console.log(replaceVowels("apple and apricot are amazing", "a"));

