// Write a function that converts a string to uppercase and returns it.
// function capital(str){ 
//     return str.toUpperCase();
// }
// console.log(capital("hyyyy"));

// Write a function that joins two strings with a space between them.
// let str=["hyy","my","name"];
// console.log(str.join(" "));
// function join(a,b){
//  return a +" "+b;
// }
// console.log(join("hyyy","dd"));

// Write a function that takes an array of numbers and prints each element using a for...of loop.
// let array=["apple","mango","banana"];
// for(let arr of array){
//     console.log(arr);
// }
 
// Write a function that returns the total of all numbers in an array [2,4,6,8,10].
// function summ(array){
// let sum=0;
// for(let arr of array){
//     sum+=arr;    
// }
// console.log(sum);
// }
// summ([2,4,6,8,10,70]) 

//  Write a function that prints the elements of an array in reverse order using a for loop.
// function reverse(str){
//     for(i=str.length-1;i>=0;i--){
//         console.log(str[i]);
//     }
// }
// reverse([3,4,21,30,43]);

// Write a function that finds the largest number in an array.
// function largest(array){
//     console.log(Math.max.apply(0,array));
// }
// largest([2,3,211,34]);

//smallest
// function smallest(array){
//     console.log(Math.min.apply(0,array));
// }
// smallest([2,4,6,8,10,70,0])

// Write a function that takes a string and returns how many times the letter “a” appears in it.
// function counting(string){
//     let count=0;
//     let letter="Aa";
//     for(i=0;i<=string.length;i++){
//         if(letter.includes(string[i])){
//             count++;
//         }
//     }
//         return count;
// }
// console.log(counting("shabin"));

// Create a function that takes a number and prints whether it’s odd or even using a for loop.
//ARROW FUNCTION.
// let oddOrEven = num=>(num%2==0 ? "even":"odd");
// console.log(oddOrEven(201));

// function oddOrEven(num){
//     for(i=0;i<=num;i++){
//         if(i%2==0){
//             console.log(i+" even");
//         }else{
//             console.log(i+' odd');
//         }
//     }
// }
// oddOrEven(13)
 
//Write a function that takes a string and prints each character using a while loop.
//  function char(string){
//     i=0;
//     while(i<string.length){
//         console.log(string[i]);
//         i++
//     }
//  }
//  char("shabin");

// Create an object student with name, mark, and a method show() that prints “Name: , Mark: ”.
// let object={
//     name: "shabin",
//     mark:"84%",
//    show: function(){
//     console.log("Name : "+this.name);
//     console.log("Mark : "+this.mark);
    
//    }
// }
// object.show();

//  for(i=1;i<=16;i++){
//             if(i%3==0&&i%5==0){
//                console.log("fizzbuzz");
//             }else if(i%5==0){
//                     console.log("buzz");
//             }else if(i%3==0){W
//                 console.log("fizz");
//        }
//  }