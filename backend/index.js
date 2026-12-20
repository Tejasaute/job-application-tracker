require('dotenv').config();
const express = require('express');

const app = express();
const connectDB = require('./config/mongodb')
const cors = require( "cors" );
const { errorHandler } = require('./middleware/auth.middleware');


connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true }))



app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use('/api/auth', require('./routes/user.route'));
app.use("/api/applications", require("./routes/application.route"));
app.use(errorHandler);


 

app.listen(process.env.PORT, function(){
    console.log("Server is running on port 3000")
})

