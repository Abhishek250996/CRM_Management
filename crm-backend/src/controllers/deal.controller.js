import Deal from "../models/Deal.js";

/* GET all deals */
export const getDeals = async (req, res) => {
  try {
    const deals = await Deal.find().populate("customer", "name");
    res.json(deals || []);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch deals" });
  }
};

/* GET deal by ID */
export const getDealById = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id).populate(
      "customer",
      "name email phone"
    );
    if (!deal) return res.status(404).json({ message: "Deal not found" });
    res.json(deal);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch deal" });
  }
};

/* CREATE deal */
export const createDeal = async (req, res) => {
  try {
  const deal = await Deal.create({
  ...req.body,
 
      user: req.user.id,        
      assignedTo: req.body.assignedTo || req.user.id,  
});

    res.status(201).json(deal);
  } catch (err) {
    res.status(400).json({ message: "Deal creation failed" });
  }
};

/* UPDATE deal */
export const updateDeal = async (req, res) => {
  try {
    const deal = await Deal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!deal) return res.status(404).json({ message: "Deal not found" });
    res.json(deal);
  } catch (err) {
    res.status(400).json({ message: "Deal update failed" });
  }
};

/* DELETE deal */
export const deleteDeal = async (req, res) => {
  try {
    await Deal.findByIdAndDelete(req.params.id);
    res.json({ message: "Deal deleted" });
  } catch (err) {
    res.status(400).json({ message: "Deal delete failed" });
  }
};


/* GET pipeline data */
export const getPipelineDeals = async (req, res) => {
  try {
    const deals = await Deal.find()
      .populate("customer", "name");

    const pipeline = {
      Lead: [],
      Qualified: [],
      Negotiation: [],
      "Closed Won": [],
      "Closed Lost": [],
    };

    deals.forEach((deal) => {
      pipeline[deal.stage]?.push(deal);
    });

    res.json(pipeline);
  } catch (err) {
    res.status(500).json({ message: "Failed to load pipeline" });
  }
};

/* UPDATE deal stage */
export const updateDealStage = async (req, res) => {
  try {
    const { stage } = req.body;

    const deal = await Deal.findByIdAndUpdate(
      req.params.id,
      { stage },
      { new: true }
    );

    res.json(deal);
  } catch (err) {
    res.status(500).json({ message: "Stage update failed" });
  }
};