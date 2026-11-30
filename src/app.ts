import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors'
import albumSearchRoutes from './routes/getBandInfosRoutes.js'


const app = express()

app.use(
    cors({
        origin: process.env.CORS_ORIGIN || '*'
    })
)
app.use(express.json())

// Route get for health
app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({status: 'ok'})
})

// TRatamento de erros
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.log(err.stack)
    res.status(500).json({error: 'Internal Server Error'})
})

app.use('/searchBandInfo', albumSearchRoutes)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})