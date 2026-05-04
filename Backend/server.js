






const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const cors = require("cors");
const dotenv = require("dotenv");
const reportRoutes = require('./routes/reportRoutes');

const adminReportRoutes = require("./routes/adminReportRoutes");


const app = express();

dotenv.config();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/auth", authRoutes);


app.use("/api", require("./routes/profile"));





app.use("/api", require("./routes/quiz"));
app.use("/api/universities", require("./routes/universities"));

app.use("/api/programs", require("./routes/programs"));

const questionRoutes = require("./routes/questions");


app.use("/api/questions", questionRoutes);


app.use("/api/admin/reports", adminReportRoutes);


app.use("/api/shortlist", require("./routes/shortlist"));
app.use("/api/ai", require("./routes/ai"));





app.use('/api/report', reportRoutes);

app.use("/api/admin", require("./routes/admin"));


mongoose
  .connect(process.env.MONGO_URL, {
    serverSelectionTimeoutMS: 50000,
  })
  .then(() => {
    console.log("MongoDb Connected!");

    app.listen(PORT, () => {
      console.log(`Server is Running on PORT: ${PORT}`);
    });
  });



















  










  