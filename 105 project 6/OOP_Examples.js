// Example 1
class Animal {
    constructor(name, species, age) {
        this.name = name;
        this.species = species;
        this.age = age;
        this.isAlive = true;
    }
    
    getInfo() {
        return `Name: ${this.name}, Species: ${this.species}, Age: ${this.age}`;
    }
}

class Dog extends Animal {
    constructor(name, breed, age) {
        super(name, "Canine", age);
        this.breed = breed;
        this.isLoyal = true;
    }
    
    makeSound() {
        return `${this.name} barks: Woof! Woof!`;
    }
    
}

// Example 2

class Vehicle {
    
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = 0;
    }

    getInfo() {
        return `${this.year} ${this.make} ${this.model} - Mileage: ${this.mileage}`;
    }
}

class Car extends Vehicle {
    constructor(make, model, year, engineNumber, doors) {
        super(make, model, year, engineNumber);
        this.doors = doors;
        this.gear = 'P';
    }
    
    drive(miles) {
        if (this.isRunning()) {
            this.mileage += miles;
            this.gear = 'D';
            return `Driving ${miles} miles. Total mileage: ${this.mileage}`;
        }
        return "Please start the car first!";
    }
}



const myDog = new Dog("Buddy", "Golden Retriever", 3);

console.log(myDog.makeSound());

const myCar = new Car("Toyota", "Camry", 2022, "ENG123456", 4);
console.log(myCar.getInfo());

