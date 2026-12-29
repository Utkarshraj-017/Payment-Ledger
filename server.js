require("dotenv").config()        // Load environment variables from .env file - to access MONGO_URI for connecting to DB in db.js

const app = require("./src/app")
const connectToDB = require("./src/config/db")

connectToDB()

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})