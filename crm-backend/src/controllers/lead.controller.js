import Lead from "../models/Lead.js";

/* Get all leads */
export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().populate("assignedTo", "name");
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch leads" });
  }
};

/* Get lead by ID */
export const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate(
      "assignedTo",
      "name"
    );

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch lead" });
  }
};

/* Create lead */
export const createLead = async (req, res) => {
  try {
    const lead = await Lead.create({
  ...req.body,
  user: req.user.id, // ✅ REQUIRED
});

    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ message: "Failed to create lead" });
  }
};

/* Update lead */
export const updateLead = async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(updatedLead);
  } catch (err) {
    res.status(500).json({ message: "Failed to update lead" });
  }
};

/* Assign lead to user */
export const assignLead = async (req, res) => {
  try {
    const { userId } = req.body;

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { assignedTo: userId },
      { new: true }
    ).populate("assignedTo", "name");

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: "Failed to assign lead" });
  }
};

/* Delete lead */
export const deleteLead = async (req, res) => {
  try {
    const deletedLead = await Lead.findByIdAndDelete(req.params.id);

    if (!deletedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json({ message: "Lead deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete lead" });
  }
};
