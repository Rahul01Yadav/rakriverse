
const User = require("../models/User");

// GET GLOBAL LEADERBOARD
const getLeaderboard = async (req, res) => {
  try {
    const users = await User.find()
      .select("name profileImage xp quizzesPlayed accuracy")
      .sort({ xp: -1, createdAt: 1 })
      .limit(100)
      .lean();

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      id: user._id,
      name: user.name,
      profileImage: user.profileImage || "",
      xp: user.xp || 0,
      quizzesPlayed: user.quizzesPlayed || 0,
      accuracy: user.accuracy || 0
    }));

    const currentUserId = req.user._id.toString();

    const myRank = leaderboard.find(
      (player) => player.id.toString() === currentUserId
    );

    // Find the user's actual rank, even outside the top 100
    let rank = myRank?.rank ?? null;

    if (!rank) {
      const currentUser = await User.findById(currentUserId)
        .select("xp")
        .lean();

      if (currentUser) {
        rank = await User.countDocuments({
          xp: { $gt: currentUser.xp }
        }) + 1;
      }
    }

    return res.status(200).json({
      leaderboard,
      myRank: rank,
      totalPlayers: await User.countDocuments()
    });

  } catch (error) {
    console.error("Leaderboard Error:", error);

    return res.status(500).json({
      message: "Unable to load leaderboard."
    });
  }
};

module.exports = { getLeaderboard };
