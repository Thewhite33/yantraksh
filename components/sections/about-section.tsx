"use client"

import { motion } from "framer-motion"

export function AboutSection() {
  return (
    <section id="about" className="bg-background px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-muted-foreground text-sm uppercase tracking-widest mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          About Yantraksh
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Celebrating <span className="text-primary">Innovation</span> &{" "}
              <span className="text-accent">Technology</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Yantraksh is our annual technical festival that brings together brilliant minds from across the country to
              showcase their technical prowess, innovative ideas, and engineering excellence.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              From cutting-edge robotics competitions to intense coding challenges, Yantraksh offers a platform for
              students to learn, compete, and network with industry professionals and fellow tech enthusiasts.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Join us for an unforgettable experience filled with innovation, collaboration, and technological
              breakthroughs.
            </p>
          </motion.div>

          <motion.div
            className="relative aspect-square overflow-hidden [clip-path:polygon(5%_0%,100%_0%,100%_95%,95%_100%,5%_100%,0%_5%)]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/tech-festival-students-innovation-technology-event.jpg"
              alt="Yantraksh Festival"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
