import express from 'express'

// Importar o controller
import { getInGeminiBandInfo } from '../controllers/getBandInfosController.js'

const router = express.Router();
router.post('/', getInGeminiBandInfo);

export default router;