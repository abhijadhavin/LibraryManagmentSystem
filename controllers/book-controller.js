import {UserModel, BookModel} from '../model/index.js';

const getAllBooks = async (req, res) => {
    try {
        const books = await BookModel.find();
        res.status(200).json({
            success: true,
            books,
            message: "All Books fetched successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false, 
            message: "Error while fetching books",
            error: error.message
        })
    }
}

const getBookById = async (req, res) => {
    try {
        const {id} = req.params;
        const book = await BookModel.findById(id);          
        if(!book) {
            return res.status(404).json({
                success: false,
                message: `Book not found with id ${id}`
            })
        }
        res.status(200).json({
            success: true,
            book,
            message: "Book fetched successfully"
        })
    }                  
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while fetching book",
            error: error.message
        })
    }
}       

const createBook = async (req, res) => {
    try {
        const {title, author, ISBN, genre, copiesAvailable, publishedDate, pages} = req.body;
        const book = await BookModel.create({
            title,                              
            author,
            ISBN,
            genre,
            copiesAvailable,
            publishedDate,
            pages
        });
        res.status(201).json({
            success: true,
            book,
            message: "Book created successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while creating book",
            error: error.message
        })
    }
}   

const updateBook = async (req, res) => {
    try {
        const {id} = req.params;
        const {title, author, ISBN, genre, copiesAvailable, publishedDate, pages} = req.body;
        const book = await BookModel.findByIdAndUpdate(id, {
            title,
            author,
            ISBN,
            genre,
            copiesAvailable,
            publishedDate,
            pages
        }, {new: true});
        if(!book) {
            return res.status(404).json({
                success: false,
                message: `Book not found with id ${id}`
            })
        }
        res.status(200).json({
            success: true,
            book,
            message: "Book updated successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while updating book",
            error: error.message
        })
    }           
}

const deleteBook = async (req, res) => {
    try {
        const {id} = req.params;
        const book = await BookModel.findByIdAndDelete(id);
        if(!book) {     
            return res.status(404).json({
                success: false,
                message: `Book not found with id ${id}`
            })
        }
        res.status(200).json({
            success: true,
            message: "Book deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while deleting book",
            error: error.message
        })
    }
}

export {getAllBooks, getBookById, createBook, updateBook, deleteBook};  



