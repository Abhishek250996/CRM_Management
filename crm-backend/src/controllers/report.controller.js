import Deal from "../models/Deal.js";
import Lead from "../models/Lead.js";

/* ============================
   AGENT PERFORMANCE REPORT
============================ */
export const getAgentPerformance = async (req, res) => {
  try {
    const data = await Deal.aggregate([
      {
        $match: {
          user: req.user._id,          // ✅ IMPORTANT
          assignedTo: { $exists: true }
        }
      },
      {
        $group: {
          _id: {
            agent: "$assignedTo",
            stage: "$stage",
          },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: "$_id.agent",
          dealsClosed: {
            $sum: {
              $cond: [
                { $eq: ["$_id.stage", "Closed Won"] },
                "$count",
                0
              ],
            },
          },
          dealsLost: {
            $sum: {
              $cond: [
                { $eq: ["$_id.stage", "Closed Lost"] },
                "$count",
                0
              ],
            },
          },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "agent",
        },
      },
      { $unwind: "$agent" },
      {
        $project: {
          _id: 0,
          agent: "$agent.name",
          dealsClosed: 1,
          dealsLost: 1,
        },
      },
      { $sort: { dealsClosed: -1 } }, // ✅ nice for UI
    ]);

    res.json(data);
  } catch (err) {
    console.error("Agent performance error:", err);
    res.status(500).json({ message: "Failed to load agent performance" });
  }
};


/* ============================
   LEAD CONVERSION REPORT
============================ */
export const getLeadConversionReport = async (req, res) => {
  try {
    const result = await Lead.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    if (!result.length) {
      return res.json({
        totalLeads: 0,
        stages: [],
      });
    }

    const totalLeads = result.reduce((sum, r) => sum + r.count, 0);

    const stages = result.map((r) => ({
      stage: r._id,
      leads: r.count,
      conversion: totalLeads
        ? Number(((r.count / totalLeads) * 100).toFixed(1))
        : 0,
    }));

    res.json({
      totalLeads,
      stages,
    });
  } catch (err) {
    console.error("Lead conversion report error:", err);
    res.status(500).json({ message: "Failed to load lead report" });
  }
};


export const getSalesReport = async (req, res) => {
  try {
    const { agent, month } = req.query;

    const match = {
      stage: "Closed Won",
    };

    if (agent && agent !== "all") {
      match.assignedTo = new mongoose.Types.ObjectId(agent);
    }

    if (month) {
      const start = new Date(`${month}-01`);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);

      match.createdAt = { $gte: start, $lt: end };
    }

    /* 📈 CHART DATA */
    const chart = await Deal.aggregate([
      { $match: match },
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$value" },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    const monthNames = [
      "", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const chartData = chart.map((c) => ({
      month: monthNames[c._id],
      revenue: c.revenue,
    }));

    /* 📋 TABLE DATA */
    const table = await Deal.find(match)
      .populate("assignedTo", "name")
      .select("name value stage assignedTo");

    res.json({
      chart: chartData,
      table: table.map((d) => ({
        deal: d.name,
        agent: d.assignedTo?.name || "—",
        value: d.value,
        status: d.stage,
      })),
    });
  } catch (err) {
    console.error("Sales report error:", err);
    res.status(500).json({ message: "Failed to load sales report" });
  }
};