let student1: {
    name: string;
    age: number
}

student1 = {
    name: 'lokesh',
    age: 25
}

console.log(student1)

interface student2{
    name: string;
    age: number
}

const student3: student2 = {
    name: 'lokesh',
    age: 25
}

const student4: student2 = {
    name: 'shanmukh',
    age: 20
}


console.log(student3)
console.log(student4)

interface student5{
    name: string;
    age?: number
}

const student6: student5 = {
    name: 'Ravi'
}

interface Product{
    readonly id: number;
    name: string
}

const product: Product = {
    id: 101,
    name: 'laptop'
}

console.log(product)

type status = "pass" | "fail"

type Person = {
    name: string
}

type Employee = {
    dept: string
}

type lead = Person & Employee

const lead1: lead = {
    name: 'ravi',
    dept: 'QA'
}

console.log(lead1)

interface Person1 {
    name: string
}

interface Employee1 extends Person1{
    dept:string
}

const emp: Employee1 = {
    name: 'ravi',
    dept: 'QA'
}

console.log(emp)