Electricity Billing System

This is a web-based electricity billing application built using Node.js, Express, and MongoDB.

OVERVIEW

This project automates the electricity billing process. It allows administrators to manage users, supervisors to record meter readings, and consumers to view and pay their bills.

FEATURES

    User registration and login system
    Admin dashboard for managing consumers and employees
    Supervisor panel for recording meter readings
    Consumer dashboard to view bill details
    Payment processing system
    Tiered billing calculation based on consumption slabs
    Support for different meter types (Household, Commercial, Industrial)

TECHNOLOGIES USED

    Backend     : Node.js, Express.js,middlewares
    Database    : MongoDB with Mongoose
    Frontend    : HTML, CSS, JavaScript
    Styling     : Custom CSS with Poppins font

HOW TO RUN

Prerequisites:
    Node.js installed on your machine
    MongoDB running on localhost:27017

Steps:
    1. Open terminal in the project folder
    2. Install dependencies:
       npm install
    3. Start the server:
       node lab1.js
    4. Open browser and go to:
       http://localhost:3002

LOGIN CREDENTIALS

    Admin Login:
        Username: admin
        Password: admin

    Consumer/Employee: 
        Use credentials created through admin panel

PROJECT STRUCTURE

    lab1.js         -   Main server entry point
    routes.js       -   All API endpoints and page routes
    db.js           -   Database connection and schema
    billingUtils.js -   Billing calculation and validation logic
    
    HTML Files:
        login.html      -   Login page
        admin.html      -   Admin dashboard
        supervisor.html -   Supervisor panel
        user.html       -   Consumer dashboard
        payment.html    -   Payment page
        form.html       -   Registration form
    
    CSS:
        style.css       -   Main stylesheet
    
    Documentation:
        DOCUMENTATION.md -  Module specifications
        TEST_PLAN.md     -  Test plan and results

BILLING SLABS

    Units 0-50      :   Rs. 1.50 per unit
    Units 51-100    :   Rs. 2.50 per unit
    Units 101-150   :   Rs. 3.50 per unit
    Units 150+      :   Rs. 4.50 per unit
    Base Charge     :   Rs. 25 (fixed)
    
    Commercial connections have +1 surcharge per unit
    Industrial connections have +2 surcharge per unit

TESTING

Run the test suite with:
    node testall.js
    read testplan.md for more details.

All 11 unit tests pass with 100% success rate.

