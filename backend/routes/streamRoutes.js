import express from 'express';

import{
    getLiveStreams,
    startStream,
    endStream
} from '../controllers/streamController.js'

const router= express.Router();


router.get('/', getLiveStreams);

router.post('/start', startStream);

router.post('/:id/end', endStream);

export default router;