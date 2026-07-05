import express from "express";
import { saveAnnouncement } from "../controllers/announcementController.js";

const router = express.Router();

router.post("/announcements", saveAnnouncement);

export default router;  