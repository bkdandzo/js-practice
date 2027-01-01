let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020
}
console.log("My car is a" + " " + car.brand + " " + car.model);

//Replacing a property value in an object
let book = {
    title: "JavaScript Basics",
    pages: 150
};

//Change pages to 200.
book.pages = 200;

console.log(book.pages);

//Adding new property course with value community
/*let student = {
    name: "Ama",
    age: 21
}

student.course = "Computer Science";

console.log(student.course);

console.log(student);*/

//Deleting a property from an object
let phone = {
    brand: "Samsung",
    model: "S24",
    price: 700
}
//Deleting price from the phone object
delete phone.price;

console.log(phone);

//Object with an Array
let person = {
    name: "Kwame",
    hobbies: ["Swimming", "Gaming", "Singing"]
}
console.log(person.hobbies);

let school = [
    {name: "Tot To Teen", loaction: "Adenta",
        services: function() {
            return "We're here to worship"
        }
    },
    {name: "ASDA", loaction:"Madina"}
]
console.log(church.services);



