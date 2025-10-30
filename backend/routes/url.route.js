import express from 'express';
import { generateShortUrl, redirectToOriginalUrl } from '../controllers/url.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/generate', verifyToken, generateShortUrl);
router.get('/:shortCode', redirectToOriginalUrl)

export default router;