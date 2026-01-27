const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/newuser');
        console.log("Connected to database successfully");
    } catch (err) {
        console.log("Failed to connect to database", err);
        process.exit(1);
    }
};

const userSchema = new mongoose.Schema({
    name: String,
    mobile: String,
    username: String,
    password: String,
    role: String,
    address: String,
    meter_no: String,
    meter_type: String,
    units: Number,
    amount: Number,
    previous_dues: { type: Number, default: 0 },
    due_date: Date
});

const User = mongoose.model('userinfos', userSchema);

module.exports = {
    connectDB,
    User
};
