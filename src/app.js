import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();


//basic configurations
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));
app.use(express.static("public"))
app.use(cookieParser());

//cors configurations
app.use(cors({
    origin:process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials:true,
    medthods:["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
    allowedHeaders:["Authorization","Content-Type"],
}),);


//import the routes
import healthCheckRouter from "./routes/healthcheck.routes.js";

import authrouter from "./routes/auth.routes.js";

import projectRouter from "./routes/project.routes.js"

app.use("/api/v1/healthcheck",healthCheckRouter);

app.use("/api/v1/auth",authrouter);

app.use("/api/v1/projects",projectRouter);

app.get("/",(req,res)=>{
    res.send("welcome back");
})


export default app;