// Write a function that takes an array of numbers and returns the sum of only the even numbers.
// function evenSum(n){
//   sum=0;
//   for(i=1;i<=n.length;i++){
//     if(n[i]%2===0){
//       sum+=n[i];
//     } 
//   }console.log(sum);
// }
// evenSum([1,2,3,45,6,8,2,2]); 
// evenSum([9,12,14,1,4]) 

// Write a function that takes an array of strings and returns the total number of characters from all strings combined.
// function totalChar(array){
//   let count=0;
//         for(let arr of array){
//            count+=arr.length;
//          }
//          console.log(count);
//   }
//   totalChar(["hyy","ahsbannd"]) 
 
//Create a function that moves all capital letters to the front of a word.
// function capToFront(word){
//    let str="";
//    let cap="";
//    for(let i=0;i<word.length;i++){
//     if(word[i]===word[i].toUpperCase()&& word[i]!==word[i].toLowerCase()){
//       str+=word[i];
//     }else{
//       cap+=word[i]
//     }
//    }
//    console.log(str+cap);
// }
// capToFront("APhpy");
// capToFront("dshsjSHABIN")

//Write a function that takes a sentence as input and returns the word with the highest number of vowels.
// function mostVowels(strings){
//   let sum=0;
//       let vow="aeiouAEIOU";
//    let newstr=strings.split(" ");
//    let result="";    
//    for(i=0;i<newstr.length;i++){
//     let word=newstr[i]
//          let count=0;
  
//   for(j=0;j<word.length;j++){
//     if(vow.includes(word[j])){
//       count++
//     }
//   }
//     if(sum<count){
//       result=word
//     }
//     sum=count
//        }
//        console.log(result);
// }
// mostVowels("Python developers write clean code");
 

