import express from 'express';
import { createFiles } from '../controllers/CreateFileController.js'

const router = express.Router();

router.post('/', createFiles);

export default router;