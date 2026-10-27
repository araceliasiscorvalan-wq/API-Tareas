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

    if (error.reason?.servers) {
        for (const [servidor, detalle] of error.reason.servers) {
            console.log("Servidor:", servidor);
            console.log("Error específico:", detalle.error);
        }
    }
});