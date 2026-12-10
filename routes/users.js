import express from "express";
import data from "../data/users.json" with { type: "json" };

import { getAllUsers, getUserById, createUser, updateUser, deleteUser } from "../controllers/user-controller.js";

const { users } = data;



const router = express.Router(); 

/**
 * Route: /
 * Method: GET
 * Description: Get the all users list
 * Access: Public  
 */

router.get("/", getAllUsers)

/**
 * Route: /:id
 * Method: GET
 * Description: Get the all user detauks
 * Access: Public
 * Paramters: id * 
 */

router.get("/:id", getUserById)

/**
 * Route: /
 * Method: POST
 * Description: Create user
 * Access: Public
 * Paramters: 
 */

router.post("/",  createUser)

/**
 * Route: /:id
 * Method: PUT
 * Description: Update User
 * Access: Public
 * Paramters: ID
 */

router.put("/:id", updateUser)

/**
 * Route: /:id
 * Method: DELETE
 * Description: delete User
 * Access: Public
 * Paramters: ID
 */

router.delete("/:id",  deleteUser)

export default router;