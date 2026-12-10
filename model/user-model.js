import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        phone: { type: String, required: true },
        subscription: {
            type: {
                type: String,
                enum: ["Basic", "Standard", "Premium"],
                required: true,
            },
            startDate: { type: Date, required: true },
            validTill: { type: Date, required: true },
            renewalDate: { type: Date, required: true },
            fine: { type: Number, default: 0 },
        },
        issuedBooks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book" }],   
    },
    {
        timestamps: true,
    }
);


const UserModel = mongoose.model("UserModel", userSchema);

export default UserModel;


 
