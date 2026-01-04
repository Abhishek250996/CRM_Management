import Lead from "../models/Lead.js";
import Deal from "../models/Deal.js";

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // ===== LEADS =====
    const totalLeads = await Lead.countDocuments({ user: userId });
    const qualifiedLeads = await Lead.countDocuments({
      user: userId,
      status: "Qualified",
    });

    // ===== DEALS =====
    const totalDeals = await Deal.countDocuments({ user: userId });
    const closedDeals = await Deal.countDocuments({
      user: userId,
      stage: "Closed Won",
    });

    const totalSalesAgg = await Deal.aggregate([
      { $match: { user: req.user._id, stage: "Closed Won" } },
      { $group: { _id: null, total: { $sum: "$value" } } },
    ]);

    const totalSales = totalSalesAgg[0]?.total || 0;

    // ===== CHART DATA =====
    const salesOverTime = await Deal.aggregate([
      { $match: { user: req.user._id, stage: "Closed Won" } },
      {
        $group: {
          _id: { $month: "$createdAt" },
          total: { $sum: "$value" },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    res.json({
      stats: {
        totalSales,
        totalLeads,
        closedDeals,
        conversionRate:
          totalLeads === 0
            ? 0
            : Math.round((closedDeals / totalLeads) * 100),
      },

      charts: {
        salesOverTime: {
          labels: salesOverTime.map((i) => `Month ${i._id}`),
          data: salesOverTime.map((i) => i.total),
        },
        leadFunnel: [
          totalLeads,
          qualifiedLeads,
          totalDeals,
          closedDeals,
        ],
        agentPerformance: [closedDeals], // can improve later
      },
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "Dashboard failed" });
  }
};
