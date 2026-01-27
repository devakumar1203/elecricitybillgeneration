const express = require('express');
const path = require('path');
const { User } = require('./db');
const { validateUser, calculateBill, formatBillResponse } = require('./billingUtils');

const router = express.Router();

router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "login.html"));
});

router.get("/supervisor", (req, res) => {
    res.sendFile(path.join(__dirname, "supervisor.html"));
});

router.get("/user", (req, res) => {
    res.sendFile(path.join(__dirname, "user.html"));
});

router.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "admin.html"));
});

router.get("/payment", (req, res) => {
    res.sendFile(path.join(__dirname, "payment.html"));
});

router.post("/register", async (req, res) => {
    const data = req.body;

    const validation = validateUser(data);
    if (!validation.isValid) {
        return res.status(400).json({ status: "error", message: validation.errors.join(" ") });
    }

    const existingUser = await User.findOne({ username: data.username });
    if (existingUser) {
        return res.status(400).json({ status: "error", message: "Username already exists" });
    }

    if (data.meterno) {
        const existingMeter = await User.findOne({ meter_no: data.meterno });
        if (existingMeter) {
            return res.status(400).json({ status: "error", message: "Meter Number (Service Number) already exists." });
        }
    }

    const newUser = {
        username: data.username,
        password: data.password,
        name: data.name,
        mobile: data.mobileno,
        role: data.role || "consumer",
        previous_dues: 0
    };

    if (data.meterno) {
        newUser.meter_no = data.meterno;
        newUser.address = data.address;
        newUser.meter_type = data.meter_type;
    }

    console.log("Registering:", newUser);
    try {
        await User.create(newUser);
        res.json({ status: "success", message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ status: "error", message: "Registration failed" });
    }
});

router.post("/login", async (req, res) => {
    let login = req.body;
    console.log("Login attempt:", login);

    if (login.user === 'admin' && login.passwd === 'admin') {
        res.json({ status: "success", role: "admin", redirect: "/admin", username: "admin" });
        return;
    }

    const user = await User.findOne({ username: login.user });

    if (!user) {
        res.status(404).json({ error: "User not found" });
        return;
    }

    if (user.password === login.passwd) {
        if (user.role === "supervisor" || user.role === "employee") {
            res.json({ status: "success", role: "supervisor", redirect: "/supervisor", username: user.username });
        } else {
            res.json({ status: "success", role: "consumer", redirect: "/user", username: user.username, name: user.name });
        }
    } else {
        res.status(401).json({ error: "Invalid password" });
    }
});

router.post("/update-user", async (req, res) => {
    const data = req.body;
    try {
        await User.findOneAndUpdate({ username: data.username }, {
            name: data.name,
            mobile: data.mobileno,
            meter_no: data.meterno,
            address: data.address,
            meter_type: data.meter_type
        });
        res.json({ status: "success", message: "User updated successfully" });
    } catch (err) {
        res.status(500).json({ status: "error", message: "Update failed" });
    }
});

router.post("/delete-user", async (req, res) => {
    const { username } = req.body;
    try {
        await User.deleteOne({ username: username });
        res.json({ status: "success", message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ status: "error", message: "Deletion failed" });
    }
});

router.post("/findusers", async (req, res) => {
    let users = await User.find();
    res.json(users);
});

router.get("/all-users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
});

router.post("/add-reading", async (req, res) => {
    const { meter_no, units } = req.body;

    const user = await User.findOne({ meter_no: meter_no });
    if (!user) {
        res.status(404).json({ status: "error", message: "User not found with this Meter No" });
        return;
    }

    const current_bill_amount = calculateBill(Number(units), user.meter_type);

    const existing_amount = user.amount || 0;
    const total_amount = existing_amount + current_bill_amount;

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 15);

    const updatedUser = await User.findOneAndUpdate(
        { meter_no: meter_no },
        {
            $set: {
                units: units,
                amount: total_amount,
                due_date: dueDate
            }
        },
        { new: true }
    );

    if (updatedUser) {
        res.json({ status: "success", message: "User updated", data: updatedUser });
    } else {
        res.status(404).json({ status: "error", message: "Error updating" });
    }
});

router.post("/get-bill", async (req, res) => {
    const { username } = req.body;
    const user = await User.findOne({ username: username });
    if (user) {
        res.json(formatBillResponse(user));
    } else {
        res.status(404).send("User not found");
    }
});

router.post("/pay-bill", async (req, res) => {
    const { username, amount_paid } = req.body;
    try {
        const user = await User.findOne({ username: username });
        if (!user) return res.status(404).json({ status: "error", message: "User not found" });

        let newAmount = (user.amount || 0) - (amount_paid || 0);
        if (newAmount < 0) newAmount = 0;

        await User.findOneAndUpdate(
            { username: username },
            {
                $set: {
                    amount: newAmount,
                    previous_dues: 0,
                }
            }
        );
        res.json({ status: "success", message: "Payment processed successfully" });
    } catch (err) {
        res.status(500).json({ status: "error", message: "Payment failed" });
    }
});

module.exports = router;
