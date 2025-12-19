"use client"

import { useEffect, useEffectEvent, useState } from "react"
import { motion } from "framer-motion"
import { Trophy, Clock, Users, Medal, TrendingUp, Crown, Target, Award, Sparkles, ChevronRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock leaderboard data - will be replaced with real data later
const leaderboardData = [
  { rank: 1, team: "Tech Titans", score: 950, events: 5, members: 4, avatar: "/team1.jpg" },
  { rank: 2, team: "Code Crusaders", score: 920, events: 5, members: 3, avatar: "/team2.jpg" },
  { rank: 3, team: "Circuit Breakers", score: 890, events: 4, members: 4, avatar: "/team3.jpg" },
  { rank: 4, team: "Robo Warriors", score: 850, events: 4, members: 5, avatar: "/team4.jpg" },
  { rank: 5, team: "Byte Busters", score: 820, events: 3, members: 3, avatar: "/team5.jpg" },
]


const eventResults = [
  { name: "RoboWars", winner: "Tech Titans", time: "Completed", status: "finished", participants: 32 },
  { name: "CodeSprint", winner: "Code Crusaders", time: "Completed", status: "finished", participants: 45 },
  { name: "Circuit Master", winner: "Circuit Breakers", time: "Semi-Finals", status: "ongoing", participants: 28 },
  { name: "Tech Quiz", winner: "TBD", time: "Round 3", status: "ongoing", participants: 60 },
  { name: "Innovation Pitch", winner: "TBD", time: "Starting Soon", status: "upcoming", participants: 25 },
]

export function DashboardSection() {
  const [activeTab, setActiveTab] = useState<"leaderboard" | "results" | "live">("leaderboard")

  const getStatusColor = (status: string) => {
    switch(status) {
      case "finished": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "ongoing": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "upcoming": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  }

  const getRankColor = (rank: number) => {
    switch(rank) {
      case 1: return "from-yellow-400 to-amber-500";
      case 2: return "from-gray-400 to-gray-600";
      case 3: return "from-amber-600 to-amber-800";
      default: return "from-primary to-accent";
    }
  }

  return (
    <section id="dashboard" className="relative  px-6 py-32 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20" />
      {/* <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" /> */}
      {/* <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" /> */}
      
      

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <Badge className="mb-6 px-4 py-1.5 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
            <Sparkles className="w-3 h-3 mr-2" />
            Live Updates
          </Badge>
          
          <h2 className="text-4xl md:text-6xl  font-bold bg-gradient-to-r from-[#E100FF] via-[#f082ff] to-[#470DD0] bg-clip-text text-transparent mb-6">
            Real-Time Dashboard
          </h2>
          
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            Track live scores, event results, and team standings in real-time throughout the festival
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Participants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-foreground">189</div>
                <div className="p-3 rounded-full bg-primary/10">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
              <Progress value={75} className="mt-4 h-2 " />
              <p className="text-xs text-muted-foreground mt-2">Active in events</p>
            </CardContent>
          </Card>

          <Card className="">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Events Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-foreground">8</div>
                <div className="p-3 rounded-full bg-emerald-500/10">
                  <Medal className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <Progress value={40} className="mt-4 h-2" />
              <p className="text-xs text-muted-foreground mt-2">40% of total events</p>
            </CardContent>
          </Card>

          <Card className="">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Live Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-foreground">5</div>
                <div className="p-3 rounded-full bg-amber-500/10">
                  <Clock className="w-6 h-6 text-amber-500" />
                </div>
              </div>
              <Progress value={25} className="mt-4 h-2" />
              <p className="text-xs text-muted-foreground mt-2">Currently running</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Dashboard */}
        <Card className="border-0 shadow-2xl overflow-hidden bg-gradient-to-b from-[#121212] to-[#121212]/80 backdrop-blur-sm">
          <CardHeader className="pb-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-2xl font-bold text-foreground mt-4">Competition Dashboard</CardTitle>
                <CardDescription>Live updates from all events and competitions</CardDescription>
              </div>
            </div>
          </CardHeader>

          <Separator className="my-6 opacity-20" />

          <CardContent>
            <Tabs defaultValue="leaderboard" className="w-full" onValueChange={(value) => setActiveTab(value as any)}>
              <TabsList className="grid grid-cols-3 mb-8 gap-2">
                <TabsTrigger value="leaderboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent">
                  <Trophy className="w-5 h-5 sm:w-4 sm:h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Leaderboard</span>
                </TabsTrigger>
                <TabsTrigger value="results" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent">
                  <Medal className="w-5 h-5 sm:w-4 sm:h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Results</span>
                </TabsTrigger>
                <TabsTrigger value="live" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent">
                  <Target className="w-5 h-5 sm:w-4 sm:h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Live</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="leaderboard">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ staggerChildren: 0.05 }}
                >
                  {/* Header */}
                  <div className="hidden sm:flex px-4 py-2 text-xs text-muted-foreground font-medium bg-white/5 rounded-t-lg">
                    <div className="w-16 text-center">RANK</div>
                    <div className="flex-1">TEAM</div>
                    <div className="w-1/5 text-center">PROGRESS</div>
                    <div className="w-24 text-right">SCORE</div>
                  </div>
                  <Separator className="opacity-20" />
                  
                  {leaderboardData.map((team, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="group"
                    >
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 px-4 py-3 hover:bg-white/5 transition-colors">
                        {/* Rank */}
                        <div className="flex items-center gap-2">
    <span className="text-xs sm:hidden text-muted-foreground">RANK:</span>
    <div className="flex items-center justify-center">
      {team.rank === 1 ? (
        <Crown className="w-6 h-6 text-yellow-400" />
      ) : team.rank === 2 ? (
        <Medal className="w-6 h-6 text-gray-400" />
      ) : team.rank === 3 ? (
        <Award className="w-6 h-6 text-amber-600" />
      ) : (
        <span className="font-bold text-lg sm:text-xl">{team.rank}</span>
      )}
    </div>
  </div>

                        {/* Team Info */}
                        <div className="flex-1 flex items-center gap-4">
                          <Avatar className="w-10 h-10 border-2 border-primary/20">
                            <AvatarImage src={team.avatar} alt={team.team} />
                            <AvatarFallback className="bg-primary/10">
                              {team.team.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-bold text-base sm:text-lg text-foreground">{team.team}</h3>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <Users className="w-3 h-3" />
                                    {team.members} members
                                </span>
                                <span className="flex items-center gap-1">
                                    <Trophy className="w-3 h-3" />
                                    {team.events} events
                                </span>
                            </div>
                          </div>
                        </div>

                                                {/* Progress Bar */}

                                                <div className="hidden sm:block w-full sm:w-1/5">

                                                  <Progress value={(team.score / 1000) * 100} className="h-2 w-full" />

                                                </div>

                        {/* Score */}
                        <div className="w-full sm:w-24 text-left sm:text-right">
                          <span className="text-xs sm:hidden text-muted-foreground mr-2">SCORE:</span>
                          <span className="text-xl sm:text-2xl font-bold">{team.score}</span>
                          <span className="text-xs text-muted-foreground"> pts</span>
                        </div>
                      </div>
                      {i < leaderboardData.length - 1 && <Separator className="opacity-10" />}
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>

              <TabsContent value="results">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ staggerChildren: 0.05 }}
                >
                  {/* Header */}
                  <div className="hidden sm:flex px-4 py-2 text-xs text-muted-foreground font-medium bg-white/5 rounded-t-lg">
                    <div className="w-16 text-center">STATUS</div>
                    <div className="flex-1">EVENT</div>
                    <div className="w-40 text-right">WINNER</div>
                  </div>
                  <Separator className="opacity-20" />

                  {eventResults.map((event, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="group"
                    >
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 px-4 py-3 hover:bg-white/5 transition-colors">
                        {/* Status Column */}
                        <div className="w-full sm:w-16 text-left sm:text-center">
                          <span className="text-xs sm:hidden text-muted-foreground mr-2">STATUS:</span>
                          <div className={`p-2 rounded-md inline-flex items-center ${getStatusColor(event.status)}`}>
                            {event.status === "finished" && <Trophy className="w-4 h-4 sm:w-6 sm:h-6" />}
                            {event.status === "ongoing" && <Clock className="w-4 h-4 sm:w-6 sm:h-6" />}
                            {event.status === "upcoming" && <Target className="w-4 h-4 sm:w-6 sm:h-6" />}
                            <span className="text-xs ml-1 sm:hidden">{event.status === "finished" ? "Completed" : event.status === "ongoing" ? "Live" : "Upcoming"}</span>
                          </div>
                        </div>

                        {/* Event Info Column */}
                        <div className="flex-1">
                          <h3 className="font-bold text-base sm:text-lg text-foreground">{event.name}</h3>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {event.participants} participants
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {event.time}
                            </span>
                          </div>
                        </div>

                        {/* Winner Column */}
                        <div className="w-full sm:w-40 text-left sm:text-right">
                          <span className="text-xs sm:hidden text-muted-foreground mr-2">WINNER:</span>
                          <div className={`text-base sm:text-xl font-bold ${event.winner === "TBD" ? "text-muted-foreground" : "text-primary"}`}>
                            {event.winner}
                          </div>
                          <Badge className={`mt-2 ${getStatusColor(event.status)}`}>
                            {event.status === "finished" ? "Completed" :
                              event.status === "ongoing" ? "Live Now" : "Upcoming"}
                          </Badge>
                        </div>
                      </div>
                      {i < eventResults.length - 1 && <Separator className="opacity-10" />}
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>

              <TabsContent value="live" className="space-y-4">
                <div className="text-center py-12">
                  <div className="inline-block p-8 rounded-2xl bg-gradient-to-br from-gray/10 to-indigo-500/10 border border-primary/20">
                    <Clock className="w-16 h-16 mx-auto mb-4 text-white" />
                    <h3 className="text-2xl font-bold text-foreground mb-2">Live Stream Starting Soon</h3>
                    <p className="text-muted-foreground mb-6 max-w-md">
                      The live streaming dashboard will be activated during event hours. Stay tuned for real-time updates!
                    </p>
                    <Button className="bg-gradient-to-r from-primary to-accent">
                      <Target className="w-4 h-4 mr-2" />
                      Set Reminder
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-muted-foreground">
            <Clock className="w-3 h-3 inline mr-1" />
            Updates refresh automatically every 30 seconds
          </p>
        </motion.div>
      </div>
    </section>
  )
}