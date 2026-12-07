# Library Managment System

   This is a libary Managment API backend for the mangment of users and the books 

# Routes and the Endpoints

## /users
    GET: Get all the list of users in the system
    POST: Create/Register a new user

## /users/${id}
    GET : Get a user by ID 
    PUT: Update a user by their ID
    DELETE: Delation a user by their ID(Check if the user still has an issued book) && {is there any fine / penalty to be collected}

## /users/subscription-details/${id}
    GET: Get a user subscription details by their ID
        >> Date of subscription
        >> valid till ?
        >> fine if any ?

## /books 
    GET: Get all the books in the system
    POST: add the new book to the systemm 

## /books/${id}    
    GET: Get a book by its ID
    PUT: Update a book by its ID
    DELTE: Delete a book by its ID

## /books/issued
    GET: Get all the issued books

## /books/issued/withFine
    GET: Get all issued books with their fine amount

### subscription types
    >> Basic (3 months)
    >> Standard (6 months)
    >> Premimum (12 months)

>> if a user missed the renewal date, them user should be collectedd with $100
>> if a user missess his subscriptio, then user is expected to pay $100
>> if a user missess both renewal & subsription, then the collected amount should be $200

## commands

    npm init
    npm i express

    npm i nodemon --save-dev

    npm run dev --- to start the application

    To restore node_modules and package-lock-json ---> npm i/npm install


