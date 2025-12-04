// var firstName = prompt("enter first name")
// var lastName = prompt("enter last name")
// var fullName = firstName +" "+lastName
// console.log( "Hello:",fullName);

// var userInput = prompt("what is your favorite mobile phone model")
// console.log( "My favorite mobile model is:" ,userInput);
// console.log( "length of string is:" ,userInput.length);

// var country = "Pakistani";
// console.log( " index of n is",country.indexOf("n"));

// var string = "Hello World";
// console.log("last index of 'l' is :" ,string.lastIndexOf("l"));
// console.log("string:" ,string);

// var Country = "pakistani";
// console.log("Country" , Country);
// console.log("Character at index 3 is :" , Country.slice(3,4) );

// var firstName = prompt("enter first name")
// var lastName = prompt("enter last name")
// var fullName =  firstName.concat(lastName)
// console.log( "Hello:",fullName);

// var city = "Hyderabad";
// console.log( "City:",city);
// city = city.replace("Hyder","Islam")
// console.log( "After Replacement :",city);

// var replacing = "Ali and Sami are best friends and they play cricket together ";
// var addition = replacing.replaceAll("and", "&" )
// console.log( addition);


// var Country = "pakistan";
// console.log("Country" , Country);
// console.log( Country + "Character  at index 7 is :" , Country.charAt(7) );

// var string = "472"
// console.log(typeof(string));
// string = 472
// console.log(typeof(string));

// var userInput = prompt("enter peanuts")
// userInput = userInput.toUpperCase
// console.log(userInput);

// var arr = ['cake', 'applepie', 'cookie', 'chips', 'patties']
// var array = prompt("search by user input")


// var string = "karachi university"
// console.log(string.split("").join("\n"));


// var userinput = prompt("enter any country name of your choice")
// console.log(userinput);
// var char = userinput[userinput.length-1]
// console.log("last index of user input is" , char);


// var userinput = prompt("enter the peanut for convert it to its upper case")
// var uppercase = userinput.toUpperCase()
// console.log(uppercase);

// var userinput = prompt("enter the peanut for convert it to its upper case")


// var num = 35.36;
// console.log("number:",num);
// num = "35.36"
// result=num.replace(".","")
// console.log("Result:",result);

// var arr = ["cake", "apple pie","patties", "chips", "cookie"]
// var user = prompt("Welcome to ABC bakery . What do you want to order Sir/Ma'am.")
// for (let i=0; i<arr.length; i++){
//     alert(`${user} is availible at index ${arr[i]} in our bakerey`)
// } 
// if (arr!==user){
//     alert(` Sorry! ${user} is not availible in our bakery`)

// }
//  else{
//     alert("something went wrong")
// }


// var userInput = prompt("enter the for converterting the word in Title Case.")
// var Fletter = userInput.slice(0,1)
// var Rletters = userInput.slice(1)
// Fletter = Fletter.toUpperCase()
// Rletters = Rletters.toLowerCase()
// userInput = Fletter+Rletters;
// console.log(userInput);


// var userinput = prompt("enter username !")
// var s = false;
// for (var i=0; i<userinput.length; i++){
//     var code = userinput.charCodeAt(i)
//     if (code===33 || code===44 || code===46 || code===64 ){
//         alert("enter a valid password")
//         s = true;
//         break;
//     }
// }
//   if (!s){
//         alert("something went wrong")
//     }

// var bakery = ["applepie","cake","chips", "patties","cookie"]
// var userInput = prompt("Welcome to ABC bakery. What you want's to order Sir/Ma'am").toLowerCase()
// var a = false;
// for (var i=0; i<bakery.length; i++){
//     if (userInput===bakery[i]){
//         alert(` ${userInput} is availible at index ${i} in our bakery `)
//         a=true;
//         break;
//     }
// }
// if(!a){
//         alert( ` Sorry ${userInput} is not available in our bakery `)
// }



// var sen = "string The quick brown fox jumps over the lazy  dog"
//  var sen2 = sen.toLowerCase().split(" ")
//  var count=0;
//  for (var i=0; i<sen2.length; i++){
//     if (sen2[i] === "the"){
//    count++
//     }
// }
// console.log("the occurance of the word 'the' is " +count);


// let user = prompt("Enter Username")
// let char = user.charCodeAt(0);
// if(user.length<6){
//     alert("Password at least 6 character Long.")
// }else if(char>=48 && char<=57){
//     alert("Password Cannot start with Number")
// }
// else if (
//     (char >= 33 && char <= 47) ||
//     (char >= 58 && char <= 64) ||
//     (char >= 91 && char <= 96) ||
//     (char >= 123 && char <= 126)
// ) {
//     alert("Password Cannot start with Special Symbols");
// }
// else if((char>=65 && char<91) || (char>=97 && char<=122) ){
//     alert("Valid Username")
// }
// else{
//     alert("Invalid")
// }