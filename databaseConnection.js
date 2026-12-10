import mongoose from "mongoose"

function  DbConnection() {
    const DB_URL = process.env.MONGO_URI;    
    
    mongoose.connect(DB_URL)
        .then(() => {
            console.log('Successfully connected to MongoDB!');
        })
        .catch((error) => {
            console.error('Error connecting to MongoDB:', error);
        });

    const db = mongoose.connection;

    db.on("error", console.error.bind(console, "Connection Error"))
    db.once("open", function() {
        console.log("DB connected...")
    })



}

export default DbConnection;