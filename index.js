import express from 'express'
import dotenv from "dotenv"
//import data from "./data/users.json" with { type: "json" };

dotenv.config();
import DbConnection from "./databaseConnection.js"
import userRouter from "./routes/users.js";
import bookRouter from "./routes/books.js";



const PORT = process.env.PORT || 4000;
const app = express();


app.use(express.json());

DbConnection();

app.get("/", (req, res) => {
    res.status(200).send("Hello Wolrd")
})

app.use("/users", userRouter);
app.use("/books", bookRouter);


app.all('/{*splat}', (req, res) => {
    res.status(500).json({
        message: " SERVER NOT FOUND"
    })
})

app.listen(PORT, () => {
    console.log("SERVER IS RUNING ON http://localhost:"+PORT);
})