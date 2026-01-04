import CallLog from "../models/CallLog.js";
import Customer from "../models/Customer.js";

export const createCallLog = async (req, res) => {
  try {
    const {
      customer,
      phone,
      date,
      duration,
      status,
      notes,
    } = req.body;

    // 🔥 fetch customer name from DB
    const customerDoc = await Customer.findById(customer).select("name");

    if (!customerDoc) {
      return res.status(400).json({ message: "Customer not found" });
    }

    const callLog = await CallLog.create({
      customer,
      customerName: customerDoc.name, // ✅ FIX
      phone,
      date,
      duration,
      status,
      notes,
      user: req.user.id, // if you have auth
    });

    res.status(201).json(callLog);
  } catch (err) {
    console.error("Create call log error:", err);
    res.status(500).json({ message: "Failed to create call log" });
  }
};

/* GET ALL CALL LOGS */
export const getCallLogs = async (req, res) => {
  try {
    const logs = await CallLog.find({ user: req.user.id }).sort({
      date: -1,
    });

    res.json(logs);
  } catch (err) {
    console.error("Fetch call logs error:", err);
    res.status(500).json({ message: "Failed to load call logs" });
  }
};

/* CALL LOG STATS */
/* CALL LOG STATS */
export const getCallLogStats = async (req, res) => {
  try {
    const user = req.user.id;

    const total = await CallLog.countDocuments({ user });

    const completed = await CallLog.countDocuments({
      user,
      status: "Completed",
    });

    const missed = await CallLog.countDocuments({
      user,
      status: "Missed",
    });

    const followups = await CallLog.countDocuments({
      user,
      status: "Follow-up Required", // ✅ FIXED
    });

    res.json({ total, completed, missed, followups });
  } catch (err) {
    console.error("Call log stats error:", err);
    res.status(500).json({ message: "Failed to load stats" });
  }
};
