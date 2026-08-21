enum Day {
    Monday,
    Tuesday,
    Wednesday, 
    Thursday,
    Friday,
    Saturday,
    Sunday

}

const offDay = Day.Friday;
console.log(offDay)

enum Roles {
    Admin = "Admin",
    Moderator = "Moderator",
    Guest = "Guest"
}

const alia = {
    name: 'Alia Begum',
    role: Roles.Moderator,
}

console.log(alia)