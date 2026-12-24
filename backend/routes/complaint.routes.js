import { Router } from "express";
import * as c from "../controllers/complaint.controller.js";

const router = Router();
router.route("/").post(c.createComplaint).get(c.getComplaints);
router.route("/:id").get(c.getComplaint).put(c.updateComplaint).delete(c.deleteComplaint);
export default router;
