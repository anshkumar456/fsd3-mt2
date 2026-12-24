import Complaint from "../models/Complaint.js";

const FIELDS = ["studentName", "rollNumber", "email", "category", "location", "description"];
const pick = (body = {}, keys) =>
  Object.fromEntries(keys.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));
const found = (res, doc) =>
  doc ? res.json(doc) : res.status(404).json({ message: "Complaint not found" });

export const createComplaint = async (req, res, next) => {
  try {
    res.status(201).json(await Complaint.create(pick(req.body, FIELDS)));
  } catch (e) { next(e); }
};

export const getComplaints = async (req, res, next) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};
    if (rollNumber) {
      const safe = String(rollNumber).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.rollNumber = new RegExp(safe, "i");
    }
    if (category) filter.category = String(category);
    if (status) filter.status = String(status);
    res.json(await Complaint.find(filter).sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};

export const getComplaint = async (req, res, next) => {
  try { found(res, await Complaint.findById(req.params.id)); } catch (e) { next(e); }
};

export const updateComplaint = async (req, res, next) => {
  try {
    const updates = pick(req.body, [...FIELDS, "status"]);
    found(res, await Complaint.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }));
  } catch (e) { next(e); }
};

export const deleteComplaint = async (req, res, next) => {
  try { found(res, await Complaint.findByIdAndDelete(req.params.id)); } catch (e) { next(e); }
};
