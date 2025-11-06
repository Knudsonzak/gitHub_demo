var person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    eyeColor: "blue",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};
let name = person.fullName.bind(person);
console.log(name());


let book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
    genre: "Fiction",
    summary: function() {
        return this.title + " is a novel written by " + this.author + " in " + this.year + ".";
    }
};

console.log(book.title);
console.log(book.summary());

const person1 = {
    name: ["Jane", "Smith"],
    age: 25,
    eyeColor: "brown",
    gender: "female",
    interests: ["reading", "traveling", "cooking"],
    bio: function() {
        console.log(this.name[0] + " " + this.name[1] + " is " + this.age + " years old. ");
    },
    greeting: function() {
        console.log("Hi! I'm " + this.name[0] + ".");
    }
};

console.log(person1.bio());

let text = '{"type": "laptop", "model": "Microsoft Surface"}'

let object = JSON.parse(text);
console.log(object);
console.log(object.type);
console.log(object.model);

class person3 {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greeting() {
        console.log("Hello, my name is " + this.name + " and I am " + this.age + " years old.");
    }
}


class car {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    displayInfo() {
        console.log("Car Information:");
        console.log("Brand: " + this.brand);
        console.log("Model: " + this.model);
        console.log("Year: " + this.year);
    }
}
let myCar = new car("Toyota", "Camry", 2020);
myCar.displayInfo();


class animal {
    constructor(name, species) {
        this.name = name;
        this.species = species;
    }
    makeSound() {
        console.log(this.name + " the " + this.species + " makes a sound.");
    }
}

let myAnimal = new animal("Leo", "Lion");
myAnimal.makeSound();