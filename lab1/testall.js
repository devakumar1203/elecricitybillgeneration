const { validateUser, calculateBill } = require('./billingUtils');

console.log("===========================================");
console.log("        UNIT TEST EXECUTION REPORT        ");
console.log("===========================================\n");

let passed = 0;
let failed = 0;

function test(testId, description, actual, expected) {
    if (actual === expected) {
        console.log("[PASS] " + testId + ": " + description);
        passed++;
    } else {
        console.log("[FAIL] " + testId + ": " + description);
        console.log("       Expected: " + expected + ", Got: " + actual);
        failed++;
    }
}


console.log("--- Testing validateUser() ---\n");

test("TC-V01", "Valid user (John Doe, 1234567890)",
    validateUser({ name: "John Doe", mobileno: "1234567890" }).isValid, true);

test("TC-V02", "Invalid name with numbers",
    validateUser({ name: "John123", mobileno: "1234567890" }).isValid, false);

test("TC-V03", "Invalid phone (too short)",
    validateUser({ name: "John Doe", mobileno: "123" }).isValid, false);

test("TC-V04", "Both name and phone invalid",
    validateUser({ name: "123", mobileno: "abc" }).isValid, false);


console.log("\n--- Testing calculateBill() ---\n");

test("TC-B01", "0 units household (base charge only)",
    calculateBill(0, 'household'), 25);

test("TC-B02", "10 units household",
    calculateBill(10, 'household'), 40);

test("TC-B03", "50 units household",
    calculateBill(50, 'household'), 100);

test("TC-B04", "100 units household",
    calculateBill(100, 'household'), 225);

test("TC-B05", "100 units commercial (+1 surcharge)",
    calculateBill(100, 'commercial'), 325);

test("TC-B06", "100 units industrial (+2 surcharge)",
    calculateBill(100, 'industrial'), 425);

test("TC-B07", "200 units household (all slabs)",
    calculateBill(200, 'household'), 625);


console.log("\n===========================================");
console.log("              TEST SUMMARY                ");
console.log("===========================================");
console.log("Total Tests : " + (passed + failed));
console.log("Passed      : " + passed);
console.log("Failed      : " + failed);
console.log("Pass Rate   : " + Math.round((passed / (passed + failed)) * 100) + "%");
console.log("===========================================\n");
