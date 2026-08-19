
interface person {
    name: string,
    age: number,
}

interface student extends person {
    studentID: number
}

const person = {
    name: 'Salia',
    age: 33,
    studentID: 22200,
}

