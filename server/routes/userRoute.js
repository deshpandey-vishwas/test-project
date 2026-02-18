import express from 'express'
import { Welcome } from '../controller/userController.js';

const router = express.Router();

router.get('/', Welcome);

export default router;