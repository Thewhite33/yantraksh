"use client"

import { motion } from "framer-motion"
import { Trophy, Award, Medal } from "lucide-react"

const prizes = [
  {
    name: "Grand Prize",
    amount: "₹1,00,000",
    description: "Overall Champion across all events",
    icon: Trophy,
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    name: "Runner Up",
    amount: "₹50,000",
    description: "Second place in overall rankings",
    icon: Award,
    gradient: "from-gray-400 to-gray-600",
  },
  {
    name: "Event Winners",
    amount: "₹25,000",
    description: "First place in individual events",
    icon: Medal,
    gradient: "from-amber-600 to-amber-800",
  },
]

export function PrizesSection() {
  return (
    <section id="prizes" className="bg-background px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground">Exciting Prizes & Recognition</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Win amazing cash prizes, certificates, and internship opportunities with leading tech companies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {prizes.map((prize, i) => {
            const Icon = prize.icon
            return (
              <motion.div
                key={i}
                className="relative bg-secondary rounded-xl p-8 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                data-clickable
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${prize.gradient} opacity-10 blur-3xl`}
                />

                <div className="relative z-10">
                  <div className="inline-flex p-4 rounded-lg bg-primary/10 mb-4">
                    <Icon
                      className={`w-8 h-8 bg-gradient-to-br ${prize.gradient} bg-clip-text text-transparent`}
                      style={{ WebkitTextFillColor: "transparent" }}
                    />
                  </div>

                  <h3 className="font-serif text-2xl text-foreground mb-2">{prize.name}</h3>
                  <div
                    className={`text-4xl font-bold bg-gradient-to-br ${prize.gradient} bg-clip-text text-transparent mb-3`}
                  >
                    {prize.amount}
                  </div>
                  <p className="text-muted-foreground text-sm">{prize.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-muted-foreground">
            Plus internship opportunities, swag kits, and certificates for all participants!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
