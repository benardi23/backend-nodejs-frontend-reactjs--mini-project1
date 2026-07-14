const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/simpleapp")
.then(() => console.log("MongoDB connected"));

const userSchema = new mongoose.Schema({
  about: String,
  hobbies: String,
  work: String,
  freeTime: String,
  sports: String,
  music: String
});

const User = mongoose.model("User", userSchema);


app.post("/save", async (req, res) => {
  const user = new User(req.body);
  await user.save();

  res.json({
    message: "Saved"
  });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});