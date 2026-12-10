import {UserModel, BookModel} from '../model/index.js';


const getAllUsers = async (req, res) => {
    try {
        const users = await UserModel.find();
        res.status(200).json({
            success: true,
            users,
            message: "All Users fetched successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while fetching users",
            error: error.message
        })
    }
}

const getUserById = async (req, res) => {
    try {
        const {id} = req.params;
        const user = await UserModel.findById(id);
        if(!user) { 
            return res.status(404).json({
                success: false,
                message: `User not found with id ${id}`
            })
        }
        res.status(200).json({
            success: true,
            user,
            message: "User fetched successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while fetching user",
            error: error.message
        })
    }
}                

const createUser = async (req, res) => {
    try {
        const {name, email, phone, subscription} = req.body;
        const user = await UserModel.create({
            name,
            email,
            phone,
            subscription
        });
        res.status(201).json({
            success: true,
            user,
            message: "User created successfully"
        })
    }   catch (error) {             
        res.status(500).json({
            success: false,
            message: "Error while fetching user",
            error: error.message
        })
    }
}

const updateUser = async (req, res) => {
    try {
        const {id} = req.params;
        const data = req.body;
        const user = await UserModel.findByIdAndUpdate(id, data, {new: true});
        if(!user) {
            return  res.status(404).json({
                success: false,
                message: `User not found with id ${id}`
            })
        }
        res.status(200).json({
            success: true,
            user,
            message: "User updated successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while updating user",
            error: error.message
        })
    }
}

const deleteUser = async (req, res) => {
    try {
        const {id} = req.params;                    
        const user = await UserModel.findByIdAndDelete(id);
        if(!user) {
            return res.status(404).json({
                success: false,
                message: `User not found with id ${id}`
            })
        }
        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while deleting user",
            error: error.message
        })
    }
}       
        

export { getAllUsers, getUserById, createUser, updateUser, deleteUser };


