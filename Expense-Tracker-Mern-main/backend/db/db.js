const mongoos = require('mongoose');
// Use MONGO_URI from .env, otherwise fallback to the existing connection string (not recommended for production)
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://deadlock:asrasr123@cluster0.mnhdnpb.mongodb.net/?retryWrites=true&w=majority';

const connectDB = async() => {
    try {
        if (!process.env.MONGO_URI) {
            console.warn('WARNING: MONGO_URI not set in environment. Using default (fallback) connection which may contain credentials and is not secure.');
        }
        await mongoos.connect(MONGO_URI)
            console.log("Connected!!!")
    } catch (error) {
        console.log("Not Connected!!")
    }
}
module.exports = connectDB