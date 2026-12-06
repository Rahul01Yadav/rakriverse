
import React, { useEffect, useState } from "react";
import { getLeaderboard } from "../config/api";

export default function Leaderboard({ currentUserId }) {
  const [players, setPlayers] = useState([]);
  const [myRank, setMyRank] = useState(null);
  const [totalPlayers, setTotalPlayers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("quizverse_token");
      const data = await getLeaderboard(token);

      setPlayers(data.leaderboard || []);
      setMyRank(data.myRank);
      setTotalPlayers(data.totalPlayers || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const myPlayer = players.find(
    (player) =>
      String(player.id) === String(currentUserId)
  );

  if (loading) {
    return (
      <div className="lb-status">
        Loading leaderboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="lb-status">
        <p>{error}</p>
        <button
          className="primary-button"
          onClick={loadLeaderboard}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="lb-page">

      {/* Page heading */}
      <div className="lb-heading">
        <div>
          <span className="lb-eyebrow">
            RaKriVerse CHAMPIONS
          </span>
          <h1>Leaderboard 🏆</h1>
          <p>See how you rank against other players.</p>
        </div>

        <button
          className="lb-refresh"
          onClick={loadLeaderboard}
        >
          ↻ Refresh
        </button>
      </div>

      {/* Summary cards */}
      <div className="lb-stats">

        <div className="lb-stat-card">
          <span>Your Rank</span>
          <strong>{myRank ? `#${myRank}` : "—"}</strong>
        </div>

        <div className="lb-stat-card">
          <span>Total Players</span>
          <strong>{totalPlayers}</strong>
        </div>

        <div className="lb-stat-card">
          <span>Your XP</span>
          <strong>
            {Number(myPlayer?.xp || 0).toLocaleString("en-IN")}
          </strong>
        </div>

      </div>

      {/* Ranking table */}
      <div className="lb-table-card">

        <div className="lb-table-heading">
          <div>
            <h2>Global Rankings</h2>
            <p>Top 100 players by experience points</p>
          </div>
          <span className="lb-live">
            <i></i> Players
          </span>
        </div>

        {players.length === 0 ? (
          <div className="lb-empty">
            <span>🏆</span>
            <h3>No rankings yet</h3>
            <p>Complete a quiz to enter the leaderboard.</p>
          </div>
        ) : (

          <div className="lb-table-scroll">
            <table className="lb-table">

              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Player</th>
                  <th>Quizzes</th>
                  <th>Accuracy</th>
                  <th>XP</th>
                </tr>
              </thead>

              <tbody>
                {players.map((player) => {
                  const isMe =
                    String(player.id) === String(currentUserId);

                  return (
                    <tr
                      key={player.id}
                      className={isMe ? "lb-my-row" : ""}
                    >

                      <td>
                        <span className="lb-rank">
                          {player.rank === 1
                            ? "🥇"
                            : player.rank === 2
                            ? "🥈"
                            : player.rank === 3
                            ? "🥉"
                            : `#${player.rank}`}
                        </span>
                      </td>

                      <td>
                        <div className="lb-player">

                          <div className="lb-avatar">
                            {player.profileImage ? (
                              <img
                                src={player.profileImage}
                                alt={player.name}
                              />
                            ) : (
                              player.name?.[0]?.toUpperCase() || "U"
                            )}
                          </div>

                          <div className="lb-player-info">
                            <strong>{player.name}</strong>
                            {isMe && (
                              <span className="lb-you">YOU</span>
                            )}
                          </div>

                        </div>
                      </td>

                      <td>{player.quizzesPlayed}</td>

                      <td>
                        <span className="lb-accuracy">
                          {player.accuracy}%
                        </span>
                      </td>

                      <td>
                        <strong className="lb-xp">
                          {Number(player.xp).toLocaleString("en-IN")} XP
                        </strong>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        )}

      </div>

    </section>
  );
}
