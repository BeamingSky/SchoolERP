import express from "express";
import bodyParser from "body-parser";
import studentRoutes from "./routes/studentRoutes";
import attendanceRoutes from "./routes/attendanceRoutes";
import classRoutes from "./routes/classRoutes";
import examRoutes from "./routes/examRoutes"; 
import feeRoutes from "./routes/feesRoutes";
import marksRoutes from "./routes/marksRoutes";
import notificationRoutes from "./routes/notificationRoutes";
import schoolRoutes from "./routes/schoolRoutes"; 
import userRoutes from "./routes/userRoutes"; 
import admissionRoutes from "./routes/admissionRoutes";

const app = express();
const PORT = 5000;

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("ERP backend is running!");
});

//-----------STUDENTS------------
app.use("/api/students", studentRoutes);

//-------------ATTENDANCE----------------
app.use("/api/attendance", attendanceRoutes);

//---------------CLASS----------------
app.use("/api/classes", classRoutes);

//---------------EXAM------------------
app.use("/api/exams", examRoutes);

//-----------------FEES------------------
app.use("/api/fees", feeRoutes);

//----------------MARKS-------------------
app.use("/api/marks", marksRoutes);

//-----------------NOTIFICATION-------------------
app.use("/api/notifications", notificationRoutes);

//-------------------SCHOOL-------------------
app.use("/api/schools", schoolRoutes);

//-------------------USERS-------------------
app.use("/api/users", userRoutes);

//----------------ADMISSION-----------------
app.use("/api/admissions", admissionRoutes);

//------------------PORT----------------------
app.listen(PORT, () => {
  console.log(`ERP backend running on http://localhost:${PORT}`);
});
