const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());


const weatherData = {
  pune: { id: "01", city: "pune", weather: "rainy", temperature: "30" },
  mumbai: { id: "02", city: "mumbai", weather: "cloudy", temperature: "28" },
  delhi: { id: "03", city: "delhi", weather: "sunny", temperature: "35" }
};


app.get("/home/:city", (req, res) => {
  const city = req.params.city.toLowerCase();
  const data = weatherData[city];
  if (data) {
    res.json(data);
  } else {
    res.status(404).json({ message: "City not found" });
  }
});

app.listen(5000, () => {
  console.log("Server is start on port 5000");
});
