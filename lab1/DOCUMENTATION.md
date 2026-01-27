MODULE DOCUMENTATION
Electricity Billing System

================================================================================

PACKAGES USED

The following packages are used in this project:

    1. express       - Web framework for Node.js, used to create the server
    2. mongoose      - MongoDB object modeling, used for database operations
    3. path          - Node.js built-in module for file path handling

================================================================================

MODULE 1: DATABASE HANDLER
File: db.js

Purpose:
    This module handles the connection to MongoDB database and defines the 
    structure of user data stored in the database.

--------------------------------------------------------------------------------

Function: connectDB()

    Module Name     :   connectDB
    Input           :   None
    Preconditions   :   MongoDB server must be running on localhost port 27017
    Output          :   Console message indicating success or failure

    Logic (Pseudo-code):

        BEGIN connectDB
            TRY
                Connect to database at 'mongodb://localhost:27017/newuser'
                Print "Connected to database successfully"
            CATCH error
                Print "Failed to connect to database"
                Exit the program with code 1
            END TRY
        END connectDB

--------------------------------------------------------------------------------

User Schema Definition:

    The User schema defines what information we store for each user:
    
        name            -   String, user's full name
        mobile          -   String, 10 digit phone number
        username        -   String, unique login ID
        password        -   String, user's password
        role            -   String, can be consumer/supervisor/admin
        address         -   String, user's address
        meter_no        -   String, unique meter/service number
        meter_type      -   String, household/commercial/industrial
        units           -   Number, electricity units consumed
        amount          -   Number, bill amount in rupees
        previous_dues   -   Number, defaults to 0
        due_date        -   Date, payment due date

================================================================================

MODULE 2: BILLING UTILITIES
File: billingUtils.js

Purpose:
    This module contains all the business logic for validation, bill 
    calculation, and response formatting. These are pure functions that 
    do not depend on the database or server.

--------------------------------------------------------------------------------

Function: validateUser(data)

    Module Name     :   validateUser
    Input           :   data object containing name and mobileno fields
    Preconditions   :   None
    Output          :   Object with isValid (boolean) and errors (array)

    Logic (Pseudo-code):

        BEGIN validateUser(data)
            SET errors = empty array
            
            IF name does not match pattern [A-Za-z and spaces only] THEN
                Add "Name must contain alphabets only" to errors
            END IF
            
            IF mobileno is not exactly 10 digits THEN
                Add "Phone number must be exactly 10 digits" to errors
            END IF
            
            SET isValid = true if errors is empty, false otherwise
            RETURN object containing isValid and errors
        END validateUser

--------------------------------------------------------------------------------

Function: calculateBill(units, meterType)

    Module Name     :   calculateBill
    Input           :   units (number of electricity units consumed)
                        meterType (household, commercial, or industrial)
    Preconditions   :   units must be a non-negative number
    Output          :   Total bill amount in rupees (number)

    Logic (Pseudo-code):

        BEGIN calculateBill(units, meterType)
            
            Step 1: Determine surcharge based on meter type
                IF meterType is 'commercial' THEN
                    SET surcharge = 1
                ELSE IF meterType is 'industrial' THEN
                    SET surcharge = 2
                ELSE
                    SET surcharge = 0
                END IF
            
            Step 2: Calculate rates for each slab
                SET r1 = 1.5 + surcharge    for units 0 to 50
                SET r2 = 2.5 + surcharge    for units 51 to 100
                SET r3 = 3.5 + surcharge    for units 101 to 150
                SET r4 = 4.5 + surcharge    for units above 150
            
            Step 3: Calculate amount based on units consumed
                IF units is less than or equal to 50 THEN
                    totalAmount = units multiplied by r1
                ELSE IF units is less than or equal to 100 THEN
                    totalAmount = (50 x r1) + ((units - 50) x r2)
                ELSE IF units is less than or equal to 150 THEN
                    totalAmount = (50 x r1) + (50 x r2) + ((units - 100) x r3)
                ELSE
                    totalAmount = (50 x r1) + (50 x r2) + (50 x r3) + ((units - 150) x r4)
                END IF
            
            Step 4: Add base charge
                RETURN totalAmount + 25
                
        END calculateBill

--------------------------------------------------------------------------------

Function: formatBillResponse(user)

    Module Name     :   formatBillResponse
    Input           :   user object from database
    Preconditions   :   user must be a valid Mongoose document
    Output          :   Formatted object with additional fields

    Logic (Pseudo-code):

        BEGIN formatBillResponse(user)
            SET fineAmount = 150
            SET response = user data converted to plain object
            
            SET response.amount_with_fine = user.amount + fineAmount
            
            IF user.due_date exists THEN
                SET response.due_date_formatted = formatted date string
            ELSE
                SET response.due_date_formatted = "N/A"
            END IF
            
            RETURN response
        END formatBillResponse

================================================================================

MODULE 3: ROUTES
File: routes.js

Purpose:
    This module handles all the HTTP routes for the application. It defines
    what happens when users visit different pages or make API requests.

--------------------------------------------------------------------------------

Route: POST /register

    Module Name     :   Register User
    Input           :   JSON body with username, password, name, mobileno,
                        and optionally meterno, address, meter_type
    Preconditions   :   Username must not already exist
                        Meter number must be unique (for consumers)
    Output          :   JSON response with status and message

    Logic (Pseudo-code):

        BEGIN /register
            Receive user data from request body
            
            Call validateUser() to check input
            IF validation fails THEN
                RETURN error response with validation errors
            END IF
            
            Search database for existing username
            IF username already exists THEN
                RETURN error "Username already exists"
            END IF
            
            IF meter number is provided THEN
                Search database for existing meter number
                IF meter number already exists THEN
                    RETURN error "Meter Number already exists"
                END IF
            END IF
            
            Create new user object with provided data
            Save user to database
            RETURN success message
        END /register

--------------------------------------------------------------------------------

Route: POST /add-reading

    Module Name     :   Add Meter Reading
    Input           :   JSON body with meter_no and units
    Preconditions   :   Meter number must exist in database
    Output          :   JSON with updated user data

    Logic (Pseudo-code):

        BEGIN /add-reading
            Receive meter_no and units from request
            
            Find user in database by meter_no
            IF user not found THEN
                RETURN error "User not found with this Meter No"
            END IF
            
            Call calculateBill(units, user.meter_type) to get bill amount
            Add calculated amount to existing user amount
            
            Set due_date to 15 days from today
            
            Update user record in database
            RETURN success with updated user data
        END /add-reading

--------------------------------------------------------------------------------

Route: POST /pay-bill

    Module Name     :   Process Payment
    Input           :   JSON body with username and amount_paid
    Preconditions   :   User must exist in database
    Output          :   JSON with success or failure status

    Logic (Pseudo-code):

        BEGIN /pay-bill
            Receive username and amount_paid from request
            
            Find user in database by username
            IF user not found THEN
                RETURN error "User not found"
            END IF
            
            Calculate new amount = current amount - amount_paid
            IF new amount is negative THEN
                SET new amount = 0
            END IF
            
            Update user amount in database
            Set previous_dues to 0
            RETURN success message
        END /pay-bill

================================================================================

MODULE 4: SERVER ENTRY POINT
File: lab1.js

Purpose:
    This is the main file that starts the application. It sets up the 
    Express server and connects all the modules together.

    Module Name     :   Server Entry Point
    Input           :   None
    Preconditions   :   Node.js must be installed
                        Port 3002 must be available
    Output          :   Running web server on port 3002

    Logic:

        1. Import required modules (express, db, routes)
        2. Create Express application
        3. Set up middleware for JSON parsing and static files
        4. Call connectDB() to connect to database
        5. Mount routes module at root path
        6. Start server listening on port 3002
        7. Print "Server running on port 3002"

================================================================================

END OF DOCUMENTATION
