import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import enquiryRoutes from "./routes/enquiryRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import homeRoutes from "./routes/homeRoutes.js";
import highlightRoutes from "./routes/highlightRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import faqRoutes from "./routes/faqRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import siteSettingsRoutes from "./routes/siteSettingsRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import whyRoutes from "./routes/whyRoutes.js";
import cookieParser from "cookie-parser";
import careerRoutes from "./routes/careerRoutes.js";
const app = express();

// Middleware
app.use(cors({
    origin: [
        "https://geduconnect.com",
        "https://admin.geduconnect.com",
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176"
    ],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// Static uploads
app.use("/uploads", express.static("uploads"));

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "G Educonnect backend running 🚀",
    });
});

// Routes
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/auth", authRoutes);

app.use("/api", homeRoutes);
app.use("/api", highlightRoutes);
app.use("/api", serviceRoutes);
app.use("/api", testimonialRoutes);
app.use("/api", faqRoutes);
app.use("/api", clientRoutes);
app.use("/api", siteSettingsRoutes);
app.use("/api", blogRoutes);
app.use("/api", galleryRoutes);
app.use("/api", whyRoutes);
app.use("/api", careerRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: "API route not found" });
});

export default app;