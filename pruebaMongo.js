const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.MONGO_URL);

async function test() {
    try {
        await client.connect();
        console.log("CONEXIÓN EXITOSA A MONGO");
    } catch (error) {
        console.log("ERROR:", error.message);
    } finally {
        await client.close();
    }
}

