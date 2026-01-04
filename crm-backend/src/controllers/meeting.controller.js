import Meeting from "../models/Meeting.js";

// Get all meetings
export const getMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find({ user: req.user.id })
      .populate("customer", "name email")
      .sort({ meetingDate: 1 });

    const formatted = meetings.map((m) => ({
      _id: m._id,
      customerName: m.customer?.name || "—",
      meetingDate: m.meetingDate,
      type: m.type,
      status: m.status,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Get meetings error:", err);
    res.status(500).json({ message: "Failed to load meetings" });
  }
};


// Create meeting
export const createMeeting = async (req, res) => {
  try {
    const { customer, meetingDate, type, status } = req.body;

    if (!customer || !meetingDate) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const meeting = await Meeting.create({
      user: req.user.id,      // 🔑 VERY IMPORTANT
      customer,
      meetingDate,
      type,
      status,
    });

    res.status(201).json(meeting);
  } catch (err) {
    console.error("Create meeting error:", err);
    res.status(500).json({ message: "Failed to create meeting" });
  }
};

// Stats
export const getMeetingStats = async (req, res) => {
  const total = await Meeting.countDocuments();

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);

  const today = await Meeting.countDocuments({
    meetingDate: { $gte: todayStart, $lte: todayEnd },
  });

  const upcoming = await Meeting.countDocuments({
    meetingDate: { $gt: todayEnd },
  });

  const completed = await Meeting.countDocuments({
    status: "Completed",
  });

  res.json({ total, today, upcoming, completed });
};
