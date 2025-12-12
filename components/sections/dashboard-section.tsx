"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Trophy, Clock, Users } from "lucide-react"

// Mock leaderboard data - will be replaced with real data later
const leaderboardData = [
  { rank: 1, team: "Tech Titans", score: 950, events: 5 },
  { rank: 2, team: "Code Crusaders", score: 920, events: 5 },
  { rank: 3, team: "Circuit Breakers", score: 890, events: 4 },
  { rank: 4, team: "Robo Warriors", score: 850, events: 4 },
  { rank: 5, team: "Byte Busters", score: 820, events: 3 },
]

const eventResults = [
  { name: "RoboWars", winner: "Tech Titans", time: "Finals Complete" },
  { name: "CodeSprint", winner: "Code Crusaders", time: "Finals Complete" },
  { name: "Circuit Master", winner: "Circuit Breakers", time: "Semi-Finals" },
  { name: "Tech Quiz", winner: "TBD", time: "Ongoing" },
  { name: "Innovation Pitch", winner: "TBD", time: "Scheduled" },
]

export function DashboardSection() {
  const [activeTab, setActiveTab] = useState<"leaderboard" | "results">("leaderboard")

  return (
    <section id="dashboard" className="bg-secondary px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">Live Results Dashboard</h2>
          <p className="text-muted-foreground">Track live scores and event results in real-time</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab("leaderboard")}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === "leaderboard"
                ? "bg-primary text-primary-foreground"
                : "bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            Overall Leaderboard
          </button>
          <button
            onClick={() => setActiveTab("results")}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === "results"
                ? "bg-primary text-primary-foreground"
                : "bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            Event Results
          </button>
        </div>

        {/* Content */}
        {activeTab === "leaderboard" ? (
          <motion.div
            className="bg-background rounded-xl p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              {leaderboardData.map((team, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-lg bg-secondary hover:bg-secondary/70 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${
                      team.rank === 1
                        ? "bg-yellow-500/20 text-yellow-500"
                        : team.rank === 2
                          ? "bg-gray-400/20 text-gray-400"
                          : team.rank === 3
                            ? "bg-amber-600/20 text-amber-600"
                            : "bg-primary/20 text-primary"
                    }`}
                  >
                    {team.rank === 1 && <Trophy className="w-5 h-5" />}
                    {team.rank !== 1 && team.rank}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{team.team}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {team.events} events
                      </span>
                    </div>
                  </div>

                  <div className="text-2xl font-bold text-primary">{team.score}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="bg-background rounded-xl p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              {eventResults.map((event, i) => (
                <motion.div
                  key={i}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary hover:bg-secondary/70 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{event.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Clock className="w-4 h-4" />
                      {event.time}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Winner</div>
                    <div
                      className={`font-semibold ${event.winner === "TBD" ? "text-muted-foreground" : "text-primary"}`}
                    >
                      {event.winner}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
