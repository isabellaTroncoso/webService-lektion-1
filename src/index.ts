import { log } from 'console';
import express from 'express';
import dotenv from 'dotenv';

const app = express();
const port = 3000;
const secret = process.env.MY_GLOBAL_TEST_SECRET;

app.get("/",(req, res) => {
    res.status(200).send("Hello World!");
})

// Start Server on port variable
app.listen(port, () => {
    console.log(`Listening on port ${port}`) 
    console.log(secret)
})
