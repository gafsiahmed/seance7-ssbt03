console.log("Hello in the console");
document.write("Hello from the document object");
//window.alert('Hello from the window object')

let nom_du_variable = "Ahmed";
let name_of_variable = "Ali";
const name_of_constant = 3.14;

console.log(nom_du_variable, typeof nom_du_variable);
console.log(name_of_variable, typeof name_of_variable);
console.log(name_of_constant, typeof name_of_constant);

let a = "12";
let b = 12;

let firstName = "Aziz";
let lastName = "Ksair";

let fullName = firstName + " " + lastName;

console.log("is a diffrent than b :", a !== b);

console.log(fullName);

console.log(Math.abs(-2));

let x = 20;

let racineCaree = Math.sqrt(x);

console.log(racineCaree, "racine caree");

let maximumNumber = Math.max(1, 2, 10, 20, 100, -2, 0);

let minimumNumber = Math.min(1, 2, 10, 20, 100, -2, 0);

console.log("the maximum number is ", maximumNumber);

console.log("the minimum number is ", minimumNumber);

console.log(Math.sin(90));

let chaine_de_cara = "Halim$$123.";

console.log(chaine_de_cara.charAt(1));
console.log(chaine_de_cara.indexOf("a"));

let result = chaine_de_cara.concat(' : "mot" de passe youtube');

console.log(result.toLocaleLowerCase());
console.log(result.toUpperCase());

let add_word = result.slice(14, result.length);

console.log(add_word);

let splitted_words = add_word.split(" ");

let randomWord = "aziz,arij,omar,halim,eya,ahmed";

console.log(randomWord.split(","));
console.log(splitted_words);

let random_array = [
  1,
  2,
  3,
  4,
  -2,
  null,
  true,
  false,
  NaN,
  undefined,
  "Halim",
  "Eya",
];

console.log(random_array);

console.log("Bonjour ", random_array[11], "Welcome to opuslab");

let array = [1, 2, 3, 4];

console.log(array);

array.pop();

console.log(array);

array.unshift(9);

console.log(array);

console.log(array.concat([6, 4, 7]));

let age = 61;

if (age <= 0) {
  console.log("hey invalid age number !");
} else if (age > 0 && age < 18) {
  console.log("Heyy you are underage sorry you can't enter");
} else if (age >= 18 && age <= 60) {
  console.log("Welcome to the club");
} else {
  console.log("Sorry You can't enter too old for this club");
}

// Switch statment

let fruit = window.prompt("Enter the fruit you like ");
let basePrice = 10;
let finalPrice = 0;

switch (fruit) {
  case "Orange":
    finalPrice = basePrice + 3;
    console.log("Here is your ", fruit, " the price is :", finalPrice, "Dt");
    break;

  case "Banana":
    finalPrice = basePrice + 5;
    console.log("Here is your ", fruit, " the price is :", finalPrice, "Dt");
    break;

  case "Manga":
    finalPrice = basePrice + 7.5;
    console.log("Here is your ", fruit, " the price is :", finalPrice, "Dt");
    break;

  case "Strawberries":
    finalPrice = basePrice + 2;
    console.log("Here is your ", fruit, " the price is :", finalPrice, "Dt");
    break;

  default:
    console.log("Sorry we don't have that product");
}

let student = ["Omar", "Halim", "Eya", "Arij", "Aziz"];

for (let i = 0; i < student.length; i++) {
  console.log("Skheh el ward wel yassmin ", student[i]);
}

let i = 0;

// while (i<=10){
//     console.log("Iteration numero : ",i)
//     i+=1
// }

// en utlisant le boucle "While" parcourir le tableau "student" et affichier un message aurevoir student_name
while (i < student.length) {
  console.log("iteration numero ", i);
  console.log("Tesbahalkhir ya ", student[i]);
  i++;
}

let age2 = parseInt(prompt("Entere votre age "));

console.log(age2, typeof age2);

//this is a comment

/* 
this 
is 
a comment
*/

function mulitply( number1=0 , number2=0){
     return number1 * number2
     
}


console.log(mulitply(1000,6000))
console.log(mulitply(0,10))
console.log(mulitply(6,81))
console.log(mulitply())