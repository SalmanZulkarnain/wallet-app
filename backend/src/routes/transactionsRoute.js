import express from "express";
import { createTransaction, deleteTransaction, getSummaryById, getUserById } from "../controllers/transactionsController.js";

const router = express.Router();

router.get("/:userId", getUserById);
router.post("/", createTransaction);
router.delete("/:id", deleteTransaction);
router.get("/summary/:userId", getSummaryById);

export default router;