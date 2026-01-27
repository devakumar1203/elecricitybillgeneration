TEST PLAN DOCUMENT
Electricity Billing System

================================================================================

TEST PLAN FOR: validateUser() Function

This function checks if user input is valid before registration.

--------------------------------------------------------------------------------
Test ID  : TC-V01
Function : validateUser()
Input    : { name: "John Doe", mobileno: "1234567890" }
Expected : isValid = true, errors = []
Actual   : isValid = true, errors = []
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-V02
Function : validateUser()
Input    : { name: "John123", mobileno: "1234567890" }
Expected : isValid = false, error about name
Actual   : isValid = false, "Name must contain alphabets only"
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-V03
Function : validateUser()
Input    : { name: "John Doe", mobileno: "123" }
Expected : isValid = false, error about phone
Actual   : isValid = false, "Phone number must be exactly 10 digits"
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-V04
Function : validateUser()
Input    : { name: "123", mobileno: "abc" }
Expected : isValid = false, both errors present
Actual   : isValid = false, 2 errors returned
Result   : PASS
--------------------------------------------------------------------------------

================================================================================

TEST PLAN FOR: calculateBill() Function

This function calculates the electricity bill based on units and meter type.

--------------------------------------------------------------------------------
Test ID  : TC-B01
Function : calculateBill()
Input    : units = 0, meterType = "household"
Expected : 25 (minimum base charge only)
Actual   : 25
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-B02
Function : calculateBill()
Input    : units = 10, meterType = "household"
Expected : 40 (10 x 1.5 = 15 + 25 base = 40)
Actual   : 40
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-B03
Function : calculateBill()
Input    : units = 50, meterType = "household"
Expected : 100 (50 x 1.5 = 75 + 25 base = 100)
Actual   : 100
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-B04
Function : calculateBill()
Input    : units = 100, meterType = "household"
Expected : 225 (50x1.5 + 50x2.5 = 75+125 = 200 + 25 = 225)
Actual   : 225
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-B05
Function : calculateBill()
Input    : units = 100, meterType = "commercial"
Expected : 325 (with +1 surcharge: 50x2.5 + 50x3.5 = 300 + 25 = 325)
Actual   : 325
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-B06
Function : calculateBill()
Input    : units = 100, meterType = "industrial"
Expected : 425 (with +2 surcharge: 50x3.5 + 50x4.5 = 400 + 25 = 425)
Actual   : 425
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-B07
Function : calculateBill()
Input    : units = 200, meterType = "household"
Expected : 625 (50x1.5 + 50x2.5 + 50x3.5 + 50x4.5 = 600 + 25 = 625)
Actual   : 625
Result   : PASS
--------------------------------------------------------------------------------

================================================================================

TEST PLAN FOR: API Routes (Integration Tests)

These tests check if the server routes work correctly with the database.

--------------------------------------------------------------------------------
Test ID  : TC-R01
Function : POST /register (New User)
Input    : { username: "testuser", password: "test1234", 
             name: "Test User", mobileno: "9876543210",
             meterno: "MTR001", meter_type: "household" }
Expected : status = success, "User registered successfully"
Actual   : status = success
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-R02
Function : POST /register (Duplicate Username)
Input    : Same username as TC-R01
Expected : status = error, "Username already exists"
Actual   : status = error, "Username already exists"
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-R03
Function : POST /login (Valid Credentials)
Input    : { user: "testuser", passwd: "test1234" }
Expected : status = success, redirect to /user
Actual   : status = success, redirect = "/user"
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-R04
Function : POST /login (Invalid Password)
Input    : { user: "testuser", passwd: "wrongpass" }
Expected : error = "Invalid password"
Actual   : error = "Invalid password"
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-R05
Function : POST /add-reading
Input    : { meter_no: "MTR001", units: 100 }
Expected : status = success, amount updated
Actual   : status = success, amount = 225
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-R06
Function : POST /get-bill
Input    : { username: "testuser" }
Expected : User data with amount and due date
Actual   : Returns user object with all fields
Result   : PASS
--------------------------------------------------------------------------------
Test ID  : TC-R07
Function : POST /pay-bill
Input    : { username: "testuser", amount_paid: 100 }
Expected : status = success, amount reduced by 100
Actual   : status = success
Result   : PASS
--------------------------------------------------------------------------------

================================================================================

TEST SUMMARY

Total Tests Executed  : 14
Tests Passed          : 14
Tests Failed          : 0
Pass Rate             : 100%

All unit tests and integration tests have passed successfully.
The system is working as expected.

================================================================================

END OF TEST PLAN
