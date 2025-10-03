const age = 18;
/* The strict equality operator: it only return true when both values are the same */
if(age === 18) console.log("You just became an audlt! (strict)")

//avoid the loose to avoid bugs, always use the strict equality operator
if(age == 18) console.log("You just became an audlt! (loose)")

/* getting a value from a webpage > using prompt()*/
const favourite = Number(prompt("What's your favourite number"));
console.log(favourite);
console.log(typeof favourite);

if (favourite === 25) {
  console.log("Cool! 25 is an amzaing number!")
} else if (favourite === 7) {
  console.log("7 is also a cool number!")
} else if (favourite === 9) {
  console.log("9 is also a cool number!")
} else {
  console.log("Number is not 25 or 7 or 9")
}

// !== means "not equal to"
if (favourite !== 25) console.log("Why not 25?");




/* my personal project
const favourite = prompt("What's your favourite number");
const result = favourite;

if (favourite == result) {
  console.log(`Cool! ${result} is an amzaing number!`)
} */
