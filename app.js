import express from "express";
import {PORT} from './config/env.js'
import userRouter from "./routes/user.routes.js";
import authRouter from "./routes/auth.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import connectToDatabase from './database/mongodb.js'
import errorMiddleware from './middlewares/error.middleware.js'
import cookieParser from "cookie-parser";
import arcjetMiddleware from "./middlewares/arcjet.middleware.js"
// import workflowRouter from "./routes/workflow.routes.js";
import helmetMiddleware from "./middlewares/helmet.middleware.js"
import {generalLimiter} from "./middlewares/limiter.middleware.js"
import sanitizeMiddleware from './middlewares/sanitize.middleware.js';
import xssMiddleware from './middlewares/xss.middleware.js';
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import './jobs/reminder.job.js';


const app = express();


app.get("/files", (req, res) => {
  const directoryPath = path.join(process.cwd(), "uploads");

  fs.readdir(directoryPath, (err, files) => {
    if (err) {
      return res.status(500).json({ error: "مشکلی پیش آمد" });
    }

    // برگردوندن لیست فایل‌ها با لینک مستقیم
    const fileLinks = files.map(file => `http://localhost:5500/uploads/${file}`);
    res.json(fileLinks);
  });
});


app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use(arcjetMiddleware)
app.use(helmetMiddleware);
app.use(generalLimiter);
app.use(sanitizeMiddleware);
app.use(xssMiddleware);

app.use('/v1/auth',authRouter)
app.use('/v1/users',userRouter)
app.use('/v1/subscriptions',subscriptionRouter)
// app.use('/api/v1/workflows',workflowRouter)

app.use(errorMiddleware)
app.get('/api',(req,res)=>{
res.send('welcome to site');
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My API",
      version: "1.0.0",
      description: "مستندات API پروژه",
    },
    servers: [
      { url: `http://localhost:${PORT}` },
    ],
  },
  apis: [path.join(__dirname, "./routes/*.js")],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.listen( PORT,async ()=>{
console.log(`server running on port ${PORT}`);
await connectToDatabase()
}
)
export default app;