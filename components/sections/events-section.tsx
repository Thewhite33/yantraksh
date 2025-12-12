"use client"

import { Bot, Code, Cpu, Lightbulb, Rocket, Zap } from "lucide-react"
import { GlowingCard, GlowingCards } from "../lightswind/glowing-cards"

const events = [
  {
    name: "RoboWars",
    description: "Build and battle with autonomous robots in an arena showdown",
    icon: Bot,
    category: "Robotics",
    glowColor: "#f43f5e",
  },
  {
    name: "CodeSprint",
    description: "24-hour hackathon to solve real-world problems with code",
    icon: Code,
    category: "Programming",
    glowColor: "#3b82f6",
  },
  {
    name: "Circuit Master",
    description: "Design and implement complex electronic circuits",
    icon: Cpu,
    category: "Electronics",
    glowColor: "#14b8a6",
  },
  {
    name: "Tech Quiz",
    description: "Test your technical knowledge across multiple domains",
    icon: Lightbulb,
    category: "Quiz",
    glowColor: "#eab308",
  },
  {
    name: "Innovation Pitch",
    description: "Present your startup ideas to industry experts and investors",
    icon: Rocket,
    category: "Entrepreneurship",
    glowColor: "#9333ea",
  },
  {
    name: "Speed Debugging",
    description: "Race against time to fix bugs and optimize code",
    icon: Zap,
    category: "Programming",
    glowColor: "#db2777",
  },
]

export function EventsSection() {
  return (
    <section id="events" className="bg-background px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-muted-foreground text-sm uppercase tracking-widest mb-8">
          Events
        </p>

        <h2 className="text-4xl md:text-7xl  text-foreground mb-12">
          Compete in Exciting Modules
        </h2>

        <GlowingCards gap="1rem">
          {events.map((event, i) => {
            const Icon = event.icon
            return (
              <GlowingCard key={i} glowColor={event.glowColor}>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xs bg-indigo-600/10">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                      {event.category}
                    </span>
                    <h3 className="font-extrabold text-xl text-foreground mt-1">
                      {event.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2">
                      {event.description}
                    </p>
                  </div>
                </div>
              </GlowingCard>
            )
          })}
        </GlowingCards>
      </div>
    </section>
  )
}
