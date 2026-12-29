const express = require("express");

const app = express();

const PORT = 3000;

// Middleware to receive JSON data
app.use(express.json());

// Serve HTML files from public folder
app.use(express.static("public"));

// Handle form submission
app.post("/submit", async (req, res) => {

    try {

        const backendURL =
            process.env.BACKEND_URL || "http://localhost:5000";

        const response = await fetch(`${backendURL}/submit`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(req.body)

        });

        const result = await response.json();

        res.status(response.status).json(result);

    } catch (error) {

        console.error("Backend error:", error.message);

        res.status(500).json({
            message: "Unable to connect to Flask backend"
        });

    }

});

// Start the server
app.listen(PORT, "0.0.0.0", () => {

    console.log(`Frontend running on port ${PORT}`);

});