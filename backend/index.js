const express = require("express");
const multer = require("multer");
const router = express.Router();
const app = express();


const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  }
});

const upload = multer({ storage });
const cors = require('cors');
app.use(cors());
app.use(express.json());

app.post("/api/posts", upload.array("images"), async (req, res) => {
 const post = req.body;

  console.log(post);
  res.send("Post saved");
});
app.get("/api/posts", async (req, res) => {
  res.send("Posts retrieved");
});
app.listen(5000,()=>{
    console.log(`server running on port ${5000}`)
});
module.exports = router;
