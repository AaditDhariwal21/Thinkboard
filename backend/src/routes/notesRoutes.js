import express from "express"
import { createNote, deleteNode, getAllNotes, updateNote, getNoteById } from "../controllers/notesControllers.js"
import { protect } from "../middlewares/authMiddleware.js"

const router = express.Router()

router.get("/", protect, getAllNotes);
router.get("/:id", protect, getNoteById);
router.post("/", protect, createNote);
router.put("/:id", protect, updateNote);
router.delete("/:id", protect, deleteNode);

export default router;