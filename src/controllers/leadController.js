import Lead from "../models/Lead.js";

export const getLeads = async (req, res) => {
  const { search, stage, sort, page = 1, limit = 20 } = req.query;

  let query = {};

  if (search)
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } }
    ];

  if (stage) query.stage = stage;

  const leads = await Lead.find(query)
    .sort(sort ? { createdAt: sort === "asc" ? 1 : -1 } : {})
    .skip((page - 1) * limit)
    .limit(limit);

  const total = await Lead.countDocuments(query);

  res.json({ leads, total });
};

export const getLead = async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  res.json(lead);
};

export const stats = async (req, res) => {
  const { search, stage } = req.query;

  let query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } }
    ];
  }

  if (stage) {
    query.stage = stage;
  }

  const total = await Lead.countDocuments(query);

  const converted = await Lead.countDocuments({ ...query, stage: "converted" });

  const grouped = await Lead.aggregate([
    { $match: query },
    { $group: { _id: "$stage", count: { $sum: 1 } } }
  ]);

  res.json({ total, converted, breakdown: grouped });
};
