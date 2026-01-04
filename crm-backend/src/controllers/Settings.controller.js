import CompanySettings from "../models/CompanySettings.js";

// GET settings
export const getCompanySettings = async (req, res) => {
  try {
    let settings = await CompanySettings.findOne();

    // create default if not exists
    if (!settings) {
      settings = await CompanySettings.create({
        companyName: "",
        timezone: "GMT +5:30 (India Standard Time)",
        currency: "INR",
      });
    }

    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE settings
export const updateCompanySettings = async (req, res) => {
  try {
    const settings = await CompanySettings.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true }
    );

    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
