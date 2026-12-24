import Complaint from "../models/Complaint.js";

export const getDashboard = async (req, res, next) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
    ]);
    res.json({ total, pending, inProgress, resolved });
  } catch (e) { next(e); }
};
