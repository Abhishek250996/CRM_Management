import CompanySettings from "../models/CompanySettings.js";

// GET settings
export const getCompanySettings = async (req, res) => {
  const settings = await CompanySettings.findOne({ user: req.user.id });

  res.json(
    settings || {
      companyName: "",
      address: "",
      timezone: "",
      currency: "",
      emailNotifications: false,
      smsNotifications: false,
    }
  );
};

// UPDATE / CREATE settings
export const updateCompanySettings = async (req, res) => {
  const settings = await CompanySettings.findOneAndUpdate(
    { user: req.user.id },
    {
      ...req.body,
      user: req.user.id,
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
    }
  );

  res.json(settings);
};
