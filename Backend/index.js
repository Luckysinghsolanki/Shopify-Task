// import express from 'express';
// import dotenv from 'dotenv';
// import connectDB from './config/connectDB.js';
// import cookieParser from 'cookie-parser';
// import cors from "cors";


// dotenv.config();


// const app = express();
// app.use(cors({
//   origin:"http://localhost:5173",
//   credentials:true
// }))

// app.use(express.json())
// app.use(cookieParser())

// const PORT = process.env.PORT || 6000;
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
//   connectDB(); 
// });   




import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/connectDB.js';
import cookieParser from 'cookie-parser';
import cors from "cors";
import announcementRoutes from './routes/announcementRoutes.js'; // ✅ ADD

dotenv.config();

const app = express();

app.use(cors({
  origin: "*", // ✅ Shopify app ke liye * karo
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// ✅ Routes
app.use("/api", announcementRoutes);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

const PORT = process.env.PORT || 6000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});