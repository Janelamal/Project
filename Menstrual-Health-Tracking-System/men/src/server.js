require("dotenv").config();
const express = require("express");
const { Client } = require("pg");
const cors = require("cors"); 
const axios = require("axios");
const nodemailer = require("nodemailer");


// Create an Express app
const app = express();
app.get("/", (req, res) => {
  res.send("Welcome to the server!");
});


// Use CORS middleware
app.use(cors()); // Allow all origins
app.use(express.json());

// PostgreSQL client setup
const client = new Client({
  user: "postgres", // Replace with your PostgreSQL username
  host: "localhost", // PostgreSQL server
  database: "menstrual", // Replace with your database name
  password: "jane_ucsa", // Replace with your PostgreSQL password
  port: 5432, // Default PostgreSQL port
});

// Connect to PostgreSQL
client
  .connect()
  .then(() => console.log("Connected to PostgreSQL database!"))
  .catch((err) => console.error("Connection error", err.stack));
  

 const transporter = nodemailer.createTransport({
  service: "gmail", // You can use other services like Outlook or Yahoo
  auth: {
    user: "yehovahshalom17@gmail.com", // Replace with your email
    pass: "iyju ueqr bxus qzuv", // Replace with your email app-specific password
  },
});




// Route to send reminder email
// Route to send reminder email
app.post("/Reminder", async (req, res) => {
  const { email, reminder_type, date } = req.body;

  if (!email || !reminder_type || !date) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    console.log("Inserting reminder:", email, reminder_type, date); // Debugging logs
    const query = `INSERT INTO jebisha (email, reminder_type, date) VALUES ($1, $2, $3)`;
    await client.query(query, [email, reminder_type, date]);
    res.json({ message: "Reminder set successfully!" });
  } catch (error) {
    console.error("Database Insert Error:", error); // Logs exact error
    res.status(500).json({ error: "Error saving reminder" });
  }
});

// Fetch user's reminder
app.get("/Reminder/:email", async (req, res) => {
  const { email } = req.params;
  try {
    // Fetch reminders only if their date is greater than today
    const query = "SELECT * FROM jebisha WHERE email = $1 AND date >= CURRENT_DATE";
    const result = await client.query(query, [email]);
    res.json(result.rows);
  } catch (error) {
    console.error("Error retrieving reminder:", error);
    res.status(500).json({ error: "Error retrieving reminder" });
  }
});



app.post("/Checkout", async (req, res) => {
  const { name, email, address, cart, total } = req.body;

  try {
    const productNames = cart.map((item) => item.name).join(", ");
    const query =
      "INSERT INTO orders1 (name, email, address, products, total_amount) VALUES ($1, $2, $3, $4, $5) RETURNING name, email, address, products, total_amount";
    const values = [name, email, address, productNames, total];

    const result = await client.query(query, values);
    const newOrder = result.rows[0];

    // Send Confirmation Email
    const mailOptions = {
      from: "yehovahshalom17@gmail.com",
      to: email,
      subject: "Order Confirmation",
      text: `Hi ${name},\n\nYour order for ${productNames} has been confirmed and will reach you at ${address} soon.\n\nTotal Amount: ₹${total.toFixed(
        2
      )}\n\nThank you for shopping with us!`,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent to:", email);

    res.json({
      message: "Order confirmed and email sent successfully!",
      name: newOrder.name,
      email: newOrder.email,
      address: newOrder.address,
      products: newOrder.products,
      totalAmount: newOrder.total_amount,
    });
  } catch (error) {
    console.error("Error processing order:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/Orders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const order = await client.query("SELECT * FROM orders1 WHERE id = $1", [id]);

    if (order.rows.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order.rows[0]); // Send the first result
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Route to submit a new review
app.post("/Review", async (req, res) => {
  const { rating, review_text, review_title, nickname } = req.body;
  if (!rating || !review_text || !review_title || !nickname) {
    return res.status(400).json({ message: "All fields are required!" });
  }
  try {
    await client.query(
      "INSERT INTO reviews (rating, review_text, review_title, nickname) VALUES ($1, $2, $3, $4)",
      [rating, review_text, review_title, nickname]
    );
    res.status(201).json({ message: "Review added successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

app.get("/Review", async (req, res) => {
  try {
    const result = await client.query("SELECT * FROM reviews ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");  }
});

// Route to get all reviews



// Example route for the login
app.post("/Login", async (req, res) => {
  const { email, password } = req.body;

  // Ensure email and password are provided
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    // Query to check if the user exists
    const query = "SELECT * FROM users WHERE email = $1";
    const result = await client.query(query, [email]);

    if (result.rows.length === 0) {
      // No user found with the given email
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const user = result.rows[0];

    // Validate password (plain-text comparison)
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Check for due reminders (within the next 24 hours)
    const reminderQuery = `
      SELECT * FROM reminders1 
      WHERE user_id = $1 
      AND reminder_time >= NOW() 
      AND reminder_time <= NOW() + INTERVAL '1 day'
    `;
    const reminders = await client.query(reminderQuery, [user.id]);

    // Success
    res.status(200).json({
      message: "Login successful!",
      userId: user.id,
      reminders: reminders.rows,
    });
  } catch (err) {
    console.error("Login error:", err.stack);
    res.status(500).json({ message: "Internal server error." });
  }
});
// Signup route to register a new user
app.post("/Signup", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send("Please provide email and password.");
  }

  const query = "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *";
  client.query(query, [email, password], (err, result) => {
    if (err) {
      console.error("Query error", err.stack);
      return res.status(500).send("Internal server error");
    }

    const newUser = result.rows[0];
    delete newUser.password;

    res.status(201).send({
      message: "User registered successfully",
      user: newUser,
    });
  });
});


// Track route to save period tracking data
app.post("/Track", (req, res) => {
  const { userId, lastPeriodDate, periodLength, cycleLength } = req.body;

  if (!userId || !lastPeriodDate || !periodLength || !cycleLength) {
    return res.status(400).json({ message: "All fields are required." });
  }

  const query = 
    `INSERT INTO tracker_data (user_id, last_period_date, period_length, cycle_length) 
    VALUES ($1, $2, $3, $4) RETURNING *`;
  ;
  client.query(query, [userId, lastPeriodDate, periodLength, cycleLength], (err, result) => {
    if (err) {
      console.error("Query error", err.stack);
      return res.status(500).json({ message: "Internal server error." });
    }

    const newEntry = result.rows[0];
    res.status(201).json({
      message: "Tracking data saved successfully.",
      data: newEntry,
    });
  });
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});






