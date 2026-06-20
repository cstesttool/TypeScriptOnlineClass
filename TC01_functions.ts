function displayMessage(message: string): void{
    console.log(message)
}

displayMessage("Welcome Testing")

//return type of function
function add(a: number, b: number): number{
    return a+b;
}

console.log(add(5,2))

//real
function login(userName: string, password:string): boolean{
    if(userName === "admin" && password === "1234"){
        return true
    } 
    return false
}

console.log(login("admin", "12345"))

function greet(name: string, city?: string){
    console.log(name)
    console.log(city)
}

greet("testing")
greet("testing", "typescript")

function welcome(name: string = "Guest"){
    console.log("welcome "+name)
}

welcome()
welcome("vasu")

const multiply = (a: number, b: number): number =>{
    return a * b
}

console.log(multiply(5,2))

//conditional
let age: number = 17

if(age >= 18){
    console.log("Eligible for vote")
} else{
    console.log("Not Eligible for vote")
}

let score: number = 85

if(score >= 90){
    console.log("Grade a+")
} else if(score >= 75){
    console.log("Grade a")
} else if(score >= 60){
    console.log("Grade b")
} else{
    console.log("Grade c")
}

switch(score){
    case 85: 
        console.log("Grade a+")
        break
    case 70:
        console.log("Grade a")
        break
    default:
        console.log("default c")
        break
}

for(let i = 0; i < 5; i++){
    console.log(i)
}

let student: string[] = ["vasu", "testing", "demo"]

for(let i = 0; i < student.length; i++){
    console.log(student[i])
}

let count: number = 6

while(count <= 5){
    console.log("while "+count)
    count++
}

let num: number = 6

do{
    console.log("do while"+num)
    num++
}while(num <= 5)