
interface User {
    name: string,
    age: number,
}

const student1: User = {
    name: 'Shoaib Ahmed',
    age: 59
}

//
const student2 = {
    name: 'Shoaib Ahmed',
    age: 50
} as const; 

student1.name = 'Alia';
student2.name = 'Fariha';

console.log(student1);
console.log(student2);

