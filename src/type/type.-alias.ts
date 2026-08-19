

type Student = {
    name: string,
    age: number,
    isMarried: boolean,
    hobbies?: string[],

}

const robin: Student = {
    name: 'robin',
    age: 34,
    isMarried: false,
    hobbies: ['Playing Cricket', 'Kite Flying'],
    
}


const sobin: Student = {
    name: 'sobin',
    age: 44,
    isMarried: false,
    hobbies: ['Playing Cricket', 'Kite Flying']
}


const mobin: Student = {
    name: 'mobin',
    age: 44,
    isMarried: false,
    hobbies: ['Playing Cricket', 'Kite Flying']
}

//Important of type alias

//tuple

type studentInfo = [string, number, boolean];
const studentInfo = ['Shoaib', 40, false];
type Fruits = string[];
const fruits: Fruits = ["Sylhet", "Nigeria"];

//union
type Status = "success" | "error" | "loading";
let status: Status = "success";

//primitive type

type ID = number | string
let userID: ID;
userID = 101;
userID = 'ST-101'