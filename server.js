const express = require("express")
const app = express()

const connectDB = require("./config/db")
app.use(express.json())

connectDB()

app.use("/api/books",require("./routes/bookRoutes"))

const PORT = process.env.PORT || 2000
app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
