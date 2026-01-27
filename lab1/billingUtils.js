const validateUser = (data) => {
    const errors = [];


    if (!/^[A-Za-z\s]+$/.test(data.name)) {
        errors.push("Name must contain alphabets only.");
    }


    if (!/^\d{10}$/.test(data.mobileno)) {
        errors.push("Phone number must be exactly 10 digits.");
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

const calculateBill = (units, meterType) => {

    let surcharge = 0;
    if (meterType === 'commercial') surcharge = 1;
    else if (meterType === 'industrial') surcharge = 2;


    let totalAmount = 0;
    let r1 = 1.5 + surcharge;
    let r2 = 2.5 + surcharge;
    let r3 = 3.5 + surcharge;
    let r4 = 4.5 + surcharge;

    if (units <= 50) {
        (totalAmount = units * r1);
    } else if (units <= 100) {
        totalAmount = (50 * r1) + ((units - 50) * r2);
    } else if (units <= 150) {
        totalAmount = (50 * r1) + (50 * r2) + ((units - 100) * r3);
    } else {
        totalAmount = (50 * r1) + (50 * r2) + (50 * r3) + ((units - 150) * r4);
    }

    return totalAmount + 25;
};

const formatBillResponse = (user) => {
    const fineAmount = 150;
    const dueDate = user.due_date ? new Date(user.due_date) : null;

    let response = user.toObject();
    response.amount_with_fine = (user.amount || 0) + fineAmount;
    let formattedDate = "N/A";
    if (dueDate) {
        formattedDate = dueDate.toDateString();
    }
    response.due_date_formatted = formattedDate;

    return response;
};

module.exports = {
    validateUser,
    calculateBill,
    formatBillResponse
};
