import express from "express";
import data from "../data/books.json" with { type: "json" };
const router = express.Router(); 

const { books } = data;

/**
 * Route: /
 * Method: GET
 * Description: Get the all books list
 * Access: Public  
 */

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        data:books
    })
})

/**
 * Route: /:id
 * Method: GET
 * Description: Get the all Book detauks
 * Access: Public
 * Paramters: id * 
 */

router.get("/:id", (req, res) => {
    
    const {id} = req.params;
    

    const book =  books.find((each) => each.id == id )

    if(!book) {
        return res.status(404).json({
            success:false,
            message: "Book not found "
        })
    }

    res.status(200).json({
        success: true,
        data:book
    })
})

/**
 * Route: /
 * Method: POST
 * Description: Create Book
 * Access: Public
 * Paramters: 
 */

router.post("/", (req, res) => {  
    console.log(req.body)

    const {id, title, author, ISBN, genre, copiesAvailable, issued } = req.body;

    if(!id || !title ||  !author || !ISBN || !genre || !copiesAvailable) {
        return res.status(400).json({
            success: false, 
            message: "Please provide all the required fields"
        })
    }

    const book =  books.find((each) => each.id == id )

    if(book) {
        return res.status(404).json({
            success:false,
            message: `Book already extis with id ${id}`
        })
    }    

    books.push({
        "id": id,
        "title": title,
        "author": author,
        "ISBN": ISBN,
        "genre": genre,
        "copiesAvailable": copiesAvailable,
        "issued": issued
    } )

    res.status(201).json({
        success:true,
        message: `Book added successfully`
    })
})

/**
 * Route: /:id
 * Method: PUT
 * Description: Update Book
 * Access: Public
 * Paramters: ID
 */

router.put("/:id", (req, res) => {
    const {id} = req.params;
    
    const data = req.body;
    
    const book =  books.find((each) => each.id == id )

    if(!book) {
        return res.status(404).json({
            success:false,
            message: `Book not extis with id ${id}`
        })
    } 

    const updateBook = books.map((each) => {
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
        book: updateBook,
        message: `Book update successfully`
    })
})

/**
 * Route: /:id
 * Method: DELETE
 * Description: delete Book
 * Access: Public
 * Paramters: ID
 */

router.delete("/:id", (req, res) => {
     const {id} = req.params;

    const book =  books.find((each) => each.id == id )

    if(!book) {
        return res.status(404).json({
            success:false,
            message: `Book not extis with id ${id}`
        })
    } 

    const deleteBook = books.filter((each) => each.id != id)
  
     res.status(200).json({
        success:true,        
        books: deleteBook,
        message: `Book Delete successfully`
    })
})

export default router;