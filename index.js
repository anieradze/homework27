const user = {
    name: "Alex",
    age: 22,
    skills: ["JavaScript", "HTML", "CSS"],
    active: true
}

const jsonString = JSON.stringify(user)
console.log(jsonString)

const parsedUser = JSON.parse(jsonString)
console.log(parsedUser.name)
console.log(parsedUser.skills[0])

const usersJSON = `
[
  {"id":1,"name":"John"},
  {"id":2,"name":"Jane"},
  {"id":3,"name":"Mike"}
]
`

const users = JSON.parse(usersJSON)
users.forEach(u => console.log(u.name))

localStorage.setItem("userData", JSON.stringify(user))

const storedUser = JSON.parse(localStorage.getItem("userData"))
console.log(storedUser.age)

fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(res => res.json())
    .then(data => {
        console.log(data.title)
    })

async function getPosts() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await res.json()
    console.log(data.length)
}

getPosts()

async function sendPost() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: "Hello",
            body: "JSON data",
            userId: 1
        })
    })

    const data = await res.json()
    console.log(data.id)
}

sendPost()
// ===== Challenge 1 =====
const productJson = '{"id":1,"product":"Laptop","price":1200}';

const product = JSON.parse(productJson);
product.price *= 0.8; // 20% ფასდაკლება

const newProductJson = JSON.stringify(product);
console.log(newProductJson);
// ===== Challenge 2 =====
const userProfile = {
    name: "ნიკა",
    age: 22,
    email: "nika@gmail.com"
};

const userProfileJson = JSON.stringify(userProfile);

// ეს არ იმუშავებს, რადგან სტრინგია
console.log(userProfileJson.name); // undefined

const userProfileObj = JSON.parse(userProfileJson);
console.log(userProfileObj.name); // ნიკა


// ===== Task 1 =====
// Public APIs (სტრუქტურა)

/*
Weather API
- weather (main, description)
- main (temp, humidity)
- wind (speed)
- name

Pokemon API
- id
- name
- height
- weight
- types

Movies API (OMDb)
- Title
- Year
- Genre
- Director
- imdbRating
*/


// ===== Task 2 =====
const user = {
    id: 1,
    username: "nika22",
    email: "nika@gmail.com",
    password: "123456"
};

const shortUserJson = JSON.stringify(user, ["username", "email"]);
console.log(shortUserJson);


// ===== Personal Library =====

const myLibrary = {
    owner: "ნიკა",
    books: [
        { title: "1984", author: "George Orwell", isRead: true },
        { title: "The Hobbit", author: "J.R.R. Tolkien", isRead: false },
        { title: "Clean Code", author: "Robert C. Martin", isRead: true }
    ],
    address: {
        city: "Tbilisi",
        street: "Rustaveli"
    }
};

const libraryJson = JSON.stringify(myLibrary);
console.log(libraryJson);
console.log(libraryJson.length);


// ===== Data Parsing =====

const serverResponse =
    '{"status":"success","data":{"count":2,"users":[{"id":1,"name":"დათო"},{"id":2,"name":"ლუკა"}]}}';

const responseObj = JSON.parse(serverResponse);

// მხოლოდ users
console.log(responseObj.data.users);

// ახალი მომხმარებელი
responseObj.data.users.push({
    id: 3,
    name: "ნიკა"
});

const finalResponseJson = JSON.stringify(responseObj);
console.log(finalResponseJson);


// ===== Error Handling =====

const badJson = '{"name": ნიკა}';

try {
    JSON.parse(badJson);
} catch (err) {
    console.log("Error:", err.message);
}
// ===== Todos =====
const todos = [
    { userId: 1, id: 1, title: "delectus aut autem", completed: false },
    { userId: 1, id: 2, title: "quis ut nam facilis", completed: true },
    { userId: 1, id: 3, title: "fugiat veniam minus", completed: false },
    { userId: 1, id: 4, title: "et porro tempora", completed: true },
    { userId: 1, id: 5, title: "laboriosam mollitia", completed: true }
];

const doneTodos = todos.filter(item => item.completed);
console.log(doneTodos);

