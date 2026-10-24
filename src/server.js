import express from "express";
import cors from "cors";
const app = express();

app.use(express.json({ limit: "50mb" }));
app.use(cors({ 
  credentials: true, 
  origin: "http://localhost:5173" 
}));
let data;

app.get("/data", (req, res) => {
  res.send(data);
});

app.post("/data", (req, res) => {
  const { data: newData } = req.body;
  data = newData;
  setTimeout(() => {
    res.send({ status: true });
  }, 1200);
});

app.listen(7000, () => {
  console.log("Server is listening");
});