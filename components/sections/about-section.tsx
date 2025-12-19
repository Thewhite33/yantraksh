"use client"

import { motion } from "framer-motion"

export function AboutSection() {
  return (
    <section id="about" className="bg-background px-6 py-24 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative z-10">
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
            className="relative aspect-square group"
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            

            

            {/* Image container */}
            <div className="relative  overflow-hidden bg-background h-full w-full z-10">
              <motion.img
                src="/tedx.heic"
                alt="Yantraksh Festival"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
              
              {/* Gradient overlay on hover */}
              {/* <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" /> */}
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>

            

            {/* Floating tech elements */}
            {/* <motion.div
              className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 10, 0]
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              }}
            >
              <span className="text-primary text-2xl">⚙️</span>
            </motion.div> */}

            {/* <motion.div
              className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-accent/20 backdrop-blur-sm flex items-center justify-center"
              animate={{
                y: [0, 10, 0],
                rotate: [0, -15, 0]
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              <span className="text-accent text-xl">💻</span>
            </motion.div> */}
          </motion.div>
        </div>

        {/* Stats or features section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[
            { value: "1000+", label: "Participants" },
            { value: "50+", label: "Events" },
            { value: "24", label: "Hours" },
            { value: "3", label: "Days" },
          ].map((stat, index) => (
            <div key={index} className="relative group">
              <img src="/set2.png" alt="Decorative Border" className="w-full  object-contain" />
              <div className="absolute inset-0 flex flex-col items-center mt-3 md:mt-0 md:justify-center text-center">
                <div className="text-2xl md:text-4xl font-bold text-purple-500 sm:mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm md:text-[16px]">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}