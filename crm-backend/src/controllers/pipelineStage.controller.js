import PipelineStage from "../models/PipelineStage.js";

export const getPipelineStages = async (req, res) => {
  const stages = await PipelineStage.find({ user: req.user.id }).sort("order");
  res.json(stages);
};

export const createPipelineStage = async (req, res) => {
  const stage = await PipelineStage.create({
    user: req.user.id,
    name: req.body.name,
    order: req.body.order || 0,
  });
  res.status(201).json(stage);
};

export const deletePipelineStage = async (req, res) => {
  await PipelineStage.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  res.json({ message: "Stage removed" });
};
