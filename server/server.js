import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import connectDB from './config/mongodb.js'
import authRouter from './routes/authRoutes.js'
import userRouter from './routes/userRoutes.js'

// app config
const PORT = process.env.PORT || 4000
const app = express()
await connectDB()

const allowedOrigins = ['http://localhost:5173']
// initilze middleware 
app.use(express.json())
app.use(cookieParser())
app.use(cors({ origin: allowedOrigins, credentials: true }))

// api routes 
app.get('/', (req, res) => {
    res.send('api')
})

app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)


app.listen(PORT, () => console.log("server running at " + PORT))
