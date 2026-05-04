const person = {
    firstName: "Kasheefah",
    lastName: "Adedokun",
    age: 20,
    email: "kasheefahadedokun@gmail.com",
    isStudent: true,
    address: {
        city: "Lagos",
        country: "Nigeria"
    },
    hobbies: ["Writing", "Reading", "Singing"],
    phone: "07089920773"
}

console.log(person.firstName)
console.log(person.lastName)
console.log(person.age)
console.log(person.email)
console.log(person.isStudent)
console.log(person.address.city)
console.log(person.address.country)
console.log(person.hobbies)
console.log(person["firstName"])
console.log(person["email"])
console.log(person["address"]["city"])
console.log(person.hobbies[0])
console.log(person.phone)

delete person.isStudent
console.log(person)

person.hobbies.pop()
console.log(person.hobbies)

let arr = ["Orange", "Banana", "Guava", "Pineapple", "Apple", "Coconut", "Dragonfruit", "Grapes"]

console.log(arr[0])
console.log(arr[arr.length - 1])
console.log(arr[2])
console.log(arr[4])
console.log(arr[9])//undefined for this item means it doesn't have a value present in the array(does not exist)
arr[2] = "Lemon"
console.log(arr)

let myArray = [[1,2,3], [4,5,6], [7,8,9]]
console.log(myArray[1][2])

let y = 20
console.log(y)

y = 100
console.log(y)
y += 20
console.log(y)
y -= 16
console.log(y)
y *= 5
console.log(y)
y /= 2
console.log(y)
y %= 3
console.log(y)

//Arithmetic Operators
let x = 4
console.log(x + 5)
let z = 10
console.log(z - 5)
let r = 2
console.log(r * 2)
let a = 15
console.log(a / 3)

let b = 10
console.log(b % 3) // odd 

let h = 2
console.log(h ** 10)

//increment and Decrement
let num = 25
num++
console.log(num)
let availableDrinks = 25
++availableDrinks
console.log(availableDrinks)

let scope = 25
scope--
console.log(scope)
let steps = 25
--steps
console.log(steps)

//Comparison, Logical and Type Operators

console.log(5 == "5")   // It's true because the values are equal.
console.log(5 === "5")  // Its false although the values are equal, the data types are different.

// The strictly equal sign should be used in real code because it checks both the value and the data type, helping to avoid unexpected errors while ensuring security.

console.log(5 != "5")   // Its false because the values are equal.
console.log(5 !== "5")  // Its true because the values are equal, but data types are different.

console.log(1 < 2) // true
console.log(5 > 1) // true
console.log(10 <= 10) // true
console.log(4 >= 5) // false

//Logical Operators
console.log(5 > 3 && 2 < 3)
console.log(9 < 3 || 4 >= 4)
console.log(!true)

//Short-circuit evaluation
console.log(false && fn())
console.log(true || fn())


//typeof Operators
console.log(typeof "Bolu")
console.log(typeof 6)
console.log(typeof true)
console.log(typeof undefined)
console.log(typeof null)
console.log(typeof ["apple"])
console.log(typeof {age: 30})
console.log(typeof function(){})

let studentRecord = {
    id: 310,
    firstName: "Ifeoma",
    lastName: "Okechukwu",
    age: 25,
    course: "Accounting",
    grades: [78, 80, 85, 90],
    enrolled: true
}
console.log(studentRecord.firstName + " " + studentRecord.lastName)
console.log(studentRecord.grades[2])
let averageGrade = (studentRecord.grades[0] + studentRecord.grades[1] + studentRecord.grades[2] + studentRecord.grades[3]) / 4
    console.log(averageGrade)

studentRecord.grades.push(95)
console.log(studentRecord.grades)

studentRecord.course = "Engineering"
console.log(studentRecord.course)

studentRecord.graduationYear = 2028
console.log(studentRecord)

let students = [
   studentRecord,
   {
    id: 315,
    firstName: "Adenike",
    lastName: "Adedokun",
    age: 24,
    course: "Computer Science",
    grades: [80, 78, 90, 98],
    enrolled: false
   },
   {
    id: 350,
    firstName: "Seun",
    lastName: "Oniyide",
    age: 20,
    course: "Chemical engineering",
    grades: [80, 85, 90, 95],
    enrolled: true
   }
]

console.log(students[1].firstName)

const weekDays = [
    "Sunday",
    "Monday",
    "Tuesday"
]
 const day = new Date().getDay()

 console.log(weekDays[day])

 let myNum = 5.9
 console.log(Math.round(myNum))
 console.log(Math.floor(myNum))
 console.log(Math.ceil(myNum))

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]
console.log(Math.max(...numbers))

let random = Math.floor(Math.random() * 10 + 1)
console.log(random)

function greet(name){
    return `Hello ${name}`
}
console.log(greet("Kasheefah"))

//Arrow function: It isn't hoisted

const greetUser = (name) => `Welcome ${name}`
console.log(greetUser("Kasheefah"))

//Function Expression: It isn't hoisted

const greetPerson = function(name){
    return `Hello, ${name}`
}

//IIFE: immediately invoked
//(function(){
 //   return `Hello ${name}`
//})()

let myString = "             class"
console.log(myString.trim().toUpperCase())
console.log(myString.includes("z"))

let myNumber = 100.5678453672

console.log(myNumber.toFixed(2))

let con = "42"

console.log(typeof con)
console.log(typeof Number(con))

function addNumbers(num1, num2){
    return num1 + num2
}
let result = addNumbers(6, 7)
console.log(result)

console.table(Object.entries(person))

let collections = [1, 2,  "blue", "cars", "Fortnite"]
collections.splice(2,2, "Red dead redemption", "Apex Legend")
collections.reverse()
console.log(collections)

const rawString = "  my name is Kasheefah and i am learning JAVASCRIPT!"
function cleanString(str){
    return str
    .trim()
    .toLowerCase()
    .replace("JAVASCRIPT", "javascript")
}

const cleaned = cleanString(rawString)
console.log(cleaned)
console.log(cleaned.length)

const ar = cleaned.split("")
console.log(ar)
console.log(ar[2])

function generateSlug(title){
    return title
    .toLowerCase()
}

const theGeneratedSlug = generateSlug("Hello World")
console.log(theGeneratedSlug)

let productObject = {
    id: 400,
    name: "Perlinks",
    price: 50000,
    stock: 10,
    category: "Fashion",
    inStock: true
}

console.log(Object.keys(productObject))
console.log(Object.values(productObject))
console.log(Object.entries(productObject))

const newProductObject = {
    ...productObject,
    size: 39
}
console.log(newProductObject)

const original = ['banana','apple','mango','orange','grape']
original.push("pineapple")
original.pop()
original.shift()
original.splice(1,1,"watermelon")
console.log(original)

let number = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const sorted = number.sort((a, b) => {
    return b - a
})
console.log(sorted)

console.log(numbers.slice(0, 4))
let newArray = collections.concat(number)
console.log(newArray)

let homies = ["Mary", "Jeff", "Femi"]
console.log(`My homies are: ${homies.join(", ")}`)
console.log(homies.at(2))


let numberss = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const map = numberss.map((item) => item ** 2 )
console.log(map)
console.log(map)

const printEven = numberss.filter((numb) => numb % 2 === 0)
console.log(printEven)

const printOdd = numberss.filter ((num) => num % 2 === 1)
console.log(printOdd)

const printEvenFind = numberss.find ((num) => num % 2 === 0)
console.log(printEvenFind)

const reduced = numberss.reduce((acc,curr) => acc + curr, 0)
console.log(reduced)

const someValues = numberss.some((item) => item >= 5 )
console.log(someValues)

const allValues = numberss.every((item) => item >= 5 )
console.log(allValues)

//festus teach me how to install IDM

let now = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

const today = new Date()
console.log(now[today.getDay()])
console.log(today.getHours() +":" + today.getMinutes())
console.log(today.getDate())

// let playGame = confirm("Shall we play rock, paper or scissors.")
// if (playGame){
//     let playerChoice = prompt("Enter rock, paper or scissors.")
//     if(playerChoice){
//          let playerOne = playerChoice.trim().toLowerCase();
//         if (playerOne === "rock" || playerOne === "scissors" || playerOne === "paper"){
//             let computerChoice = Math.floor(Math.random() * 3 + 1);
//             let computer = computerChoice === 1? "rock"
//             : computerChoice === 2? "paper"
//             : "scissors";

//             let result =
//             playerOne === computer
//             ? "Tie game"
//             : playerOne === "rock" && computer === "paper"
//             ? `playerOne: ${playerOne}\ncompter: ${compter}
//             \nComputer wins!`
//             : playerOne === "paper" && computer === "scissors"
//             ? `playerOne: ${playerOne}\ncomputer: ${computer}
//             \nComputer wins`
//             : playerOne === "scissors" && computer === "rock"
//             ? `playerOne: ${playerOne}\ncomputer: ${computer}
//             \nComputer wins`
//             : playerOne === "paper" && computer === "scissors"
//             ? `playerOne: ${playerOne}\ncomputer: ${computer}
//             \nComputer wins`
//             : `playerOne: ${playerOne}\ncomputer: ${computer}
//             \nplayerOne wins`
//             alert(result);
//             let playAgain = confirm("Do you want to play again?")
//             playAgain ? location.reload(): alert("Ok, thanks for playing.")
//         }else{
//             alert("you didn't enter rock, paper or scissors.")
//         }
//     }else{
//         alert("I guess you changed your mind. Maybe next time.")
//     }
// }else{
//     alert("Ok. Maybe next time")
// }
 const toProperCase = (sweet) => {
    return sweet.charAt(0).toUpperCase() + sweet.slice(1).toLowerCase()
 }
 console.log(toProperCase("kaSheEfah"))

 const myObj ={
    name: "Kasheefah",
    hobbies: ["Eating", "Reading", "Coding"],
    isEmployed: true
}
console.log(myObj)
console.log(myObj.name)

const sendJSON = JSON.stringify(myObj)
console.log(sendJSON)


const weather ='Rainy'

if(weather === 'Sunny'){
    console.log("Wear Sunglasses")
}else if(weather === 'Foggy'){
    console.log("Stay at home!")
}else if(weather === "Rainy"){
    console.log("Take an Umbrella")
}else{
    console.log("Do whatever!")
}

let score = -10
switch (true){
    case score < 0 || score <= 100:
    console.log("Invalid score, score must be between 0 - 100")
    break;

    case score >= 80 || score === 69:
    console.log("B")
    break;

    case score >= 60 || score === 50:
    console.log("C")
    break;

    case score >= 40 || score === 30:
    console.log("D")
    break;

    case score >= 20 || score === 10:
    console.log("E")
    break;

    case score >= 0 || score === 1:
    console.log("F")
    break;

    default:
    console.log("Invalid score")
        
}

let babies = 90

console.log(`You are a/an ${babies <= 16 ? "minor" 
    : babies === 18 || babies <= 60 ? "adult" : "senior citizen"
}`)


for (let i = 0; i<= 10; i++){
    console.log(i)
}

let counted = 16

while (counted >= 16){
    console.log(counted)
    counted--
}

//for of loop

let chicks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for(const chick of chicks){
    console.log(chick * 2)
}

//for in loop

const houseMaid = {
    name: "Linda",
    age: 30,
    gender: "Female"
}

for(const key in houseMaid){
    console.log(`${key}: ${houseMaid[key]}`)
}

function grading (score){
    if (score >= 80){
        return "A"
    }else if(score >= 70){
        return "B"
    }else{
        return "F"
    }
}

console.log(grading(80))