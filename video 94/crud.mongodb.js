use("CrudDb")
db.createCollection("courses")

db.courses.insertOne({
    name: "piyush",
    price: 12,
    assignments: 23,
    project: 34
})

db.courses.insertMany([
    [
        { "name": "Aarav", "price": 45, "assignments": 12, "project": 88 },
        { "name": "Ishani", "price": 30, "assignments": 45, "project": 12 },
        { "name": "Rohan", "price": 15, "assignments": 10, "project": 50 },
        { "name": "Sanya", "price": 60, "assignments": 33, "project": 75 },
        { "name": "Vikram", "price": 22, "assignments": 18, "project": 40 },
        { "name": "Ananya", "price": 55, "assignments": 27, "project": 92 },
        { "name": "Kabir", "price": 18, "assignments": 40, "project": 15 },
        { "name": "Meera", "price": 42, "assignments": 15, "project": 66 },
        { "name": "Arjun", "price": 10, "assignments": 50, "project": 10 },
        { "name": "Zara", "price": 38, "assignments": 22, "project": 54 }
    ]
])