import express from 'express';
import { deleteFiles } from '../controllers/DeleteFileController.js';

const router = express.Router();

router.delete('/:id', deleteFiles);

export default router;