import express from "express";
import axios from "axios";
import cors from "cors";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

const app = express();
const PORT = process.env.PORT || 3000;

//Enable CORS
app.use(cors());

//Add request logging
app.use(morgan("dev"));

// Add rate limiting
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: {
    status: "fail",
    message: "Too many requests, please try again later.",
  },
});
app.use(limiter);

app.get("/me", async (req, res) => {
  console.log(`[${new Date().toISOString()}] /me endpoint called`);
  
  try {
    const { data } = await axios.get("https://catfact.ninja/fact", { timeout: 5000 });
    
    res.status(200).json({
      status: "success",
      user: {
        email: "Mglory360@gmail.com",
        name: "Oparaocha Glory",
        stack: "Node.js/Express.js",
      },
      timestamp: new Date().toISOString(),
      fact: data.fact,
    });
  } catch (error) {
    console.error("Error fetching cat fact:", error.message);
    
    res.status(200).json({
      status: "success",
      user: {
        email: "Mglory360@gmail.com",
        name: "Oparaocha Glory ",
        stack: "Node.js/Express.js",
      },
      timestamp: new Date().toISOString(),
      fact: "Could not fetch a cat fact. Please try again later.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
