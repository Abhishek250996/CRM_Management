import Customer from "../models/Customer.js";
import Lead from "../models/Lead.js";
import FollowUp from "../models/FollowUp.js";

export const createFollowUp = async (req, res) => {
  try {
    const { customer, relatedLead, dueDate, priority, notes } = req.body;

    // 🔥 Fetch customer name
    const customerDoc = await Customer.findById(customer).select("name");
    if (!customerDoc) {
      return res.status(400).json({ message: "Customer not found" });
    }

    // 🔥 Fetch lead title (optional)
    let leadTitle = null;
    if (relatedLead) {
      const leadDoc = await Lead.findById(relatedLead).select("name");
      leadTitle = leadDoc?.name || null;
    }

    const followUp = await FollowUp.create({
      customer,
      customerName: customerDoc.name,   // ✅ FIX
      relatedLead,
      leadTitle,                         // ✅ FIX
      dueDate,
      priority,
      status: "Pending",
      notes,
      user: req.user.id,
    });

    res.status(201).json(followUp);
  } catch (err) {
    console.error("Create follow-up error:", err);
    res.status(500).json({ message: "Failed to create follow-up" });
  }
};

/* =========================
   GET ALL FOLLOW-UPS (USER)
========================= */
export const getFollowUps = async (req, res) => {
 const followUps = await FollowUp.find({ user: req.user.id })
  .sort({ dueDate: 1 })
  .populate("customer", "name")
  .populate("relatedLead", "name"); // ✅ FIX


  res.json(followUps);
};


/* =========================
   FOLLOW-UP STATS
========================= */
export const getFollowUpStats = async (req, res) => {
  try {
    const user = req.user.id;

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const [total, pending, completed, today] = await Promise.all([
      FollowUp.countDocuments({ user }),
      FollowUp.countDocuments({ user, status: "Pending" }),
      FollowUp.countDocuments({ user, status: "Completed" }),
      FollowUp.countDocuments({
        user,
        dueDate: { $gte: startOfToday, $lte: endOfToday },
      }),
    ]);

    res.json({ total, today, pending, completed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   UPDATE FOLLOW-UP
========================= */
export const updateFollowUp = async (req, res) => {
  try {
    const followUp = await FollowUp.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id }, // ✅ ownership check
      req.body,
      { new: true }
    );

    if (!followUp) {
      return res.status(404).json({ message: "Follow-up not found" });
    }

    res.json(followUp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export const getCustomers = async (req, res) => {
  const customers = await Customer.find({ user: req.user.id }).select("name");
  res.json(customers);
};
