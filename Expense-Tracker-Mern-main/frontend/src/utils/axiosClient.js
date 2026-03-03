import axios from "axios";

// Use REACT_APP_API_URL to override API host during development or builds.
// Example local value: REACT_APP_API_URL=http://localhost:4000
const baseURL = process.env.REACT_APP_API_URL || 'https://expensify-tracker.onrender.com';

export const axiosClient = axios.create({
    baseURL
});
