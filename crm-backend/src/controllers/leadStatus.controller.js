import LeadStatus from "../models/LeadStatus.js";

export const getLeadStatuses = async (req, res) => {
  const statuses = await LeadStatus.find({ user: req.user.id }).sort("createdAt");
  res.json(statuses);
};

export const createLeadStatus = async (req, res) => {
  const status = await LeadStatus.create({
    user: req.user.id,
    name: req.body.name,
  });
  res.status(201).json(status);
};

export const deleteLeadStatus = async (req, res) => {
  await LeadStatus.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  res.json({ message: "Status removed" });
};
