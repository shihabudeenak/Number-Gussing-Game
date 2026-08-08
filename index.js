// console.log(`hello`);
// console.log(`i like pizza`);
// window.alert(`this is an alert!`);
// console.log(2+3);

//this is a comment
/* this is 
a multi line
comment*/ 

// document.getElementById("myH1").textContent = `HELLO`;


// let x;
// x = 2334;
// let age = 22;
// let price = 23.99;
// document.getElementById("myP1").textContent = x;
// document.getElementById("myP2").textContent = `I am ${age} Years Old!`;
// document.getElementById("myP3").textContent = `The Price is $${price}.`;

// let online = true;
// let forSale= false;
// console.log(`Bro is online: ${online}`);
// console.log(`Is this product is for sale: ${forSale}`);

// let fullName = `Shihabudheen A K` ;
// let like = `Pizza`;
// let age = 23;
// let student = true;

// document.getElementById("myH1").textContent = fullName;
// document.getElementById("myP1").textContent = `I like ${like}`;
// document.getElementById("myP2").textContent = `I am ${age} Years old`;
// document.getElementById("myP3").textContent = `I am a student: ${student}`;

// let students = 30;

// students = students +  1;
// students = students - 1;
// students = students / 1;
// students = students * 1;
// students = students ** 2;
// students = students % ;

// console.log(students);
 

// let userName ;

// userName = window.prompt("What's your name?");
// console.log(userName);

// let username ;

// document.getElementById("mySubmit").onclick = function(){
//     username = document.getElementById("myText").value;
//     document.getElementById("myH1").textContent = `Hello ${username}`;
// }


// let x, y, z;
// x = 1;
// y = 1;
// z = 1;

// x = Number(x);
// y = String(y);
// z = Boolean(z);

// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);


// const PI = 3.1459;
// let radius;
// let circumfurence;




// document.getElementById("mySubmit").onclick = function(){
//     radius = document.getElementById("myText").value;
//     circumfurence = 2 * PI * Number(radius);
//     document.getElementById("myH3").textContent = circumfurence + `cm`;

// }
// const decreaseBtn = document.getElementById("decreaseBtn");
// const resetBtn = document.getElementById("resetBtn");
// const increaseBtn = document.getElementById("increaseBtn");
// const countH1 = document.getElementById("countH1");
// let count = 0;

// decreaseBtn.onclick = function(){
//     count--;
//     countH1.textContent = count;
// }
// resetBtn.onclick = function(){
//     count = 0;
//     countH1.textContent = count;
// }
// increaseBtn.onclick = function(){
//     count++;
//     countH1.textContent = count;

// }

// const enter = document.getElementById("myEtr");
// const display1 = document.getElementById("myH11");
// const display2 = document.getElementById("myH12");
// const display3 = document.getElementById("myH13");
// let randomNum1, randomNum2, randomNum3;

// enter.onclick = function(){
//     randomNum1 = Math.floor(Math.random() * 10) + 1;
//     display1.textContent = randomNum1;
//     randomNum2 = Math.floor(Math.random() * 10) + 1;
//     display2.textContent = randomNum2;
//     randomNum3 = Math.floor(Math.random() * 10) + 1;
//     display3.textContent = randomNum3;
// }

// let day = "4";

// switch(day) {
//     case 1 :
//         console.log("it's Sunday");
//         break;
//     case 2 :
//         console.log("it's Monday");
//         break;
//     case 3 :
//         console.log("it's Tuesday");
//         break;
//     case 4 :
//         console.log("it's Wednesday");
//         break;
//     case 5 :
//         console.log("it's Thursday");
//         break;
//     case 6 :
//         console.log("it's Friday");
//         break;
//     case 7 :
//         console.log("it's Saturday");
//         break;
//     default :
//         console.log(`${day} is NOT a day`);
// l̥    
// }
// NUMBER GUESSING GAME

const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts = 0;
let guess;
let running = true;

while(running){
    
    guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
    guess = Number(guess);
    
    if(isNaN(guess)){
        window.alert("Please enter a valid number");
    }
    else if(guess < minNum || guess > maxNum){
        window.alert("Please enter a valid number");
    }
    else{
        attempts++;
        if(guess < answer){
            window.alert("TOO LOW! TRY AGAIN!");
        }
        else if(guess > answer){
            window.alert("TOO HIGH! TRY AGAIN!");
        }
        else{
            window.alert(`CORRECT! The answer was ${answer}. It took you ${attempts} attempts`);
            running = false;
        }
    }
}

