// Example 1
const person = {
    name: "John Doe",
    age: 30,
    city: "New York",
    email: "john.doe@email.com",
    hobbies: ["reading", "swimming", "coding"],
    
    introduce: function() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    },
    
};

// Example 2

const car = {
    make: "Toyota",
    model: "Camry",
    year: 2022,
    color: "blue",
    mileage: 15000,
    features: {
        airConditioning: true,
        bluetooth: true,
        navigation: false,
        sunroof: true
    },
    
    
    getInfo: function() {
        return `${this.year} ${this.make} ${this.model} - ${this.color} color, ${this.mileage} miles`;
    },
    
    drive: function(miles) {
        this.mileage += miles;
        return `Drove ${miles} miles. Total mileage: ${this.mileage}`;
    }
};

console.log(person.name); 
console.log(person.introduce()); 

console.log(car.getInfo()); 
console.log(car.drive(50)); 
console.log(car.features.bluetooth); 