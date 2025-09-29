// routes/question.routes.ts
import { Router, type Request, type Response, type NextFunction } from 'express';
import {
  createQuestion,
  listQuestions,
  getQuestion,
  updateQuestion,
  deleteQuestion,
  setBounty,
  acceptComment,
} from '../controllers/question.controller.js';
import {
  addComment,
  listComments,
  updateComment,
  deleteComment,
} from '../controllers/comment.controller.js';

const router = Router();

// Replace with your real auth (JWT/session/etc.)
function requireAuth(req: Request, res: Response, next: NextFunction) {
  // Example: decode token and set req.userId
  // For now, expect header x-user-id for testing
  const uid = req.header('x-user-id');
  if (!uid) return res.status(401).json({ error: 'Unauthorized' });
  (req as any).userId = uid;
  next();
}

// Questions
router.post('/questions', requireAuth, createQuestion);
router.get('/questions', listQuestions);
router.get('/questions/:id', getQuestion);
router.patch('/questions/:id', requireAuth, updateQuestion);
router.delete('/questions/:id', requireAuth, deleteQuestion);
router.post('/questions/:id/bounty', requireAuth, setBounty);
router.patch('/questions/:id/accept/:commentId', requireAuth, acceptComment);

// Comments on a Question
router.post('/questions/:id/comments', requireAuth, addComment);
router.get('/questions/:id/comments', listComments);

// Comment maintenance
router.patch('/comments/:commentId', requireAuth, updateComment);
router.delete('/comments/:commentId', requireAuth, deleteComment);

export default router;
