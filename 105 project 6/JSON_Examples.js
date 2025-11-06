// Example 1
const personJSON = `{
  "name": "John Smith",
  "age": 28,
  "city": "New York",
  "isEmployed": true,
  "hobbies": ["reading", "swimming", "coding"],
  "address": {
    "street": "123 Main St",
    "zipCode": "10001"
  }
}`;

// Example 2

const bookJSON = `{
  "title": "JavaScript Basics",
  "author": "Jane Doe",
  "pages": 350,
  "published": "2024-01-15",
  "inStock": false,
  "price": 29.99,
  "chapters": [
    {
      "number": 1,
      "title": "Introduction",
      "pages": 25
    },
    {
      "number": 2, 
      "title": "Variables",
      "pages": 40
    }
  ]
}`;

const person = JSON.parse(personJSON);
const book = JSON.parse(bookJSON);

console.log("Person:", person.name, "lives in", person.city);
console.log("Book:", book.title, "by", book.author);
console.log("Price: $" + book.price);