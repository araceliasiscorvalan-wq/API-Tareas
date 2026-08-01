const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URL, {
    family: 4
})
.then(() => {
    console.log("MongoDB conectado correctamente");
})
.catch((error) => {
    console.log("Error de conexión MongoDB:", error.message);
});