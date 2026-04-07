import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
    res.render("index.ejs", { countryData: null, error: null });
});

// Search Route
app.post("/search", async (req, res) => {
    const countryName = req.body.country;
    try {
        // Axios handles the GET request to the REST Countries API [cite: 247, 249]
        const response = await axios.get(`https://restcountries.com/v3.1/name/${countryName}`);
        const data = response.data[0]; // Take the first result from the array [cite: 345]
        res.render("index.ejs", { countryData: data, error: null });
    } catch (error) {
        res.render("index.ejs", { countryData: null, error: "Country not found!" });
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});