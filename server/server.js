import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import userRoutes from './routes/userRoute.js'

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: 'GET, POST, PUT, DELETE',
    credentials: true
}))


app.get('/', (req, res) => {
    return res.send('Welcome!')
})

app.use('/api/v1/user', userRoutes);


const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`server listening at PORT : ${PORT}`);

})