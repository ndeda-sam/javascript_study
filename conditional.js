let x = 5
let y = Number(prompt("enter a number"))
if (y % 2 == 0) {
    console.log("Even number")
} else {
    console.log("odd number")

}

let num1 = Number(prompt("Enter Num1"))
let num2 = Number(prompt("Enter num2"))
let Num3 = Number(prompt("Enter Num3"))

if ((num1 > num2) && (num1 > Num3)) {
    console.log("num1 is the largest")
} else if ((num2 > num1) && (num2 > num3)) {
    console.log("num2 is the largest")
} else {
    console.log("num3 is the largest")
}

function checkvoterELigiblity(prompt (age)) {
    if (age >=18) {return "you are eligible to vote";

    }else {"not eligble to vote"}
}

console.log(checkVoterEligibility(20));
console.log(checkVoterEligibility());
console.log(checkVoterEligibility(18));


let x = number (prompt("enter a value"))
let check_even= x%2==0? "Even number" :"odd number"
console.log(check_even)
 
let y = number (prompt('enter your age"))
let checkVoter_Eligibility= y%18==0 ? "eligble" : "not eligble"
 slide 69 