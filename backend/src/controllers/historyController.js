const Analysis = require("../models/Analysis");

const getHistory = async (req, res) => {
  try {
    const history = await Analysis.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch history",
      error: error.message,
    });
  }
};

module.exports = {
  getHistory,
};