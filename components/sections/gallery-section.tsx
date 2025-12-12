"use client"

import { motion } from "framer-motion"

const galleryImages = [
  "/robotics-competition-arena-robots-fighting.jpg",
  "/hackathon-students-coding-laptops-team.jpg",
  "/tech-festival-stage-speaker-presentation.jpg",
  "/electronics-workshop-circuit-boards-students.jpg",
  "/innovation-expo-project-showcase-tech.jpg",
  "/tech-quiz-competition-students-buzzer.jpg",
]

export function GallerySection() {
  // Duplicate for seamless loop
  const items = [...galleryImages, ...galleryImages]

  return (
    <section id="gallery" className="bg-primary py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <motion.h2
          className="text-3xl md:text-4xl font-serif text-primary-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Memories from Previous Editions
        </motion.h2>
        <motion.p
          className="text-primary-foreground/80 mt-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Relive the excitement and innovation from past Yantraksh festivals
        </motion.p>
      </div>

      <div className="relative">
        <motion.div
          className="flex gap-6"
          animate={{ x: [0, "-50%"] }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          {items.map((src, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[300px] md:w-[400px] rounded-xl overflow-hidden shadow-2xl"
              data-clickable
            >
              <img
                src={src || "/placeholder.svg"}
                alt={`Gallery image ${(i % galleryImages.length) + 1}`}
                className="w-full h-auto"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
