const express = require("express");
const cors = require("cors");
require("dotenv").config();

const enquiryRoutes = require("./routes/enquiry.routes");
const contactRoutes = require("./routes/contact.routes");

const app = express();

// ✅ CORS Configuration - Allow your Netlify frontend
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://indiatourcmp.netlify.app"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow Postman / server-to-server

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cors(corsOptions));
app.use(express.json());

// ✅ Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server is running perfectly!',
    timestamp: new Date().toISOString(),
    email: process.env.EMAIL_USER ? 'Configured ✓' : 'Not configured ✗'
  });
});

// ✅ Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'India Tour Company API',
    status: 'Running',
    endpoints: [
      'POST /api/enquiry',
      'POST /api/contact',
      'GET /api/health'
    ]
  });
});

app.use("/api", enquiryRoutes);
app.use("/api", contactRoutes);

// ✅ Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);

});