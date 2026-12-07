import express from "express";
import data from "../data/users.json" with { type: "json" };

const { users } = data;

const router = express.Router(); 

/**
 * Route: /
 * Method: GET
 * Description: Get the all users list
 * Access: Public  
 */

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        data:users
    })
})

/**
 * Route: /:id
 * Method: GET
 * Description: Get the all user detauks
 * Access: Public
 * Paramters: id * 
 */

router.get("/:id", (req, res) => {
    
    const {id} = req.params;
    

    const user =  users.find((each) => each.id == id )

    if(!user) {
        return res.status(404).json({
            success:false,
            message: "User not found "
        })
    }

    res.status(200).json({
        success: true,
        data:user
    })
})

/**
 * Route: /
 * Method: POST
 * Description: Create user
 * Access: Public
 * Paramters: 
 */

router.post("/", (req, res) => {  
    const {id, name, email, phone, subscription, issuedBooks } = req.body;

    if(!id || !name ||  !email || !phone || !subscription || !issuedBooks) {
        return res.status(400).json({
            success: false, 
            message: "Please provide all the required fields"
        })
    }

    const user =  users.find((each) => each.id == id )

    if(user) {
        return res.status(404).json({
            success:false,
            message: `User already extis with id ${id}`
        })
    }    

    users.push({
        "id": id,
        "name": name,
        "email": email,
        "phone": phone,
        "subscription": subscription,
        "issuedBooks": issuedBooks
    } )

    res.status(201).json({
        success:true,
        message: `User added successfully`
    })
})

/**
 * Route: /:id
 * Method: PUT
 * Description: Update User
 * Access: Public
 * Paramters: ID
 */

router.put("/:id", (req, res) => {
    const {id} = req.params;
    
    const data = req.body;
    
    const user =  users.find((each) => each.id == id )

    if(!user) {
        return res.status(404).json({
            success:false,
            message: `User not extis with id ${id}`
        })
    } 

    const updateUser = users.map((each) => {
        if(each.id == id) {
            return {
                ...each,
                ...data,
            }
        }
        return each
    })

    res.status(201).json({
        success:true,
        user: updateUser,
        message: `User update successfully`
    })
})

/**
 * Route: /:id
 * Method: DELETE
 * Description: delete User
 * Access: Public
 * Paramters: ID
 */

router.delete("/:id", (req, res) => {
     const {id} = req.params;

    const user =  users.find((each) => each.id == id )

    if(!user) {
        return res.status(404).json({
            success:false,
            message: `User not extis with id ${id}`
        })
    } 

    const deleteUser = users.filter((each) => each.id != id)
  
     res.status(200).json({
        success:true,        
        users: deleteUser,
        message: `User Delete successfully`
    })
})

export default router;