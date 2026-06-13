import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudnary.js';
import adminRouter from './routes/adminroute.js';
import doctorRouter from './routes/doctorroute.js';
import userRouter from './controllers/userRoute.js';
dotenv.config();

const app = express();
//middlewares
app.use(express.json());
app.use(cors());

//api endpoints
app.use('/api/admin',adminRouter)
//localhost port 3000/api/admin/add-doctor
app.use('/api/doctor',doctorRouter)


app.use('/api/user',userRouter)
app.get('/', (req, res) => {
    res.send('hello from server');
});

connectDB();
connectCloudinary();
app.listen(4000, () => {
    console.log('server started');
});