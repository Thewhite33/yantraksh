"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Shuffle from './shuffle';

export function Preloader({ onLoadingComplete }: { onLoadingComplete: () => void }) {
  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      onLoadingComplete()
    }, 3000)

    return () => clearTimeout(timer)
  }, [onLoadingComplete])

  const text = "YANTRAKSH"
  const letters = text.split("")

  return (
    <AnimatePresence mode="wait">
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Animated background gradient */}
          <motion.div
            className="absolute inset-0 opacity-30"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 1.5 }}
          >
            <div className="absolute inset-0 " />
          </motion.div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Animated text */}
                        <Shuffle
              text="YANTRAKSH 6.0"
              shuffleDirection="right"
              duration={0.35}
              animationMode="evenodd"
              shuffleTimes={1}
              ease="power3.out"
              stagger={0.03}
              threshold={0.1}
              triggerOnce={true}
              triggerOnHover={true}
              loop={true}
              loopDelay={0.3}
              respectReducedMotion={true}
              className=" text-4xl md:text-6xl text-purple-600 "
              

            />
            {/* <div className="flex gap-1">
              {letters.map((letter, index) => (
                <motion.span
                  key={index}
                  className="font-serif text-6xl md:text-8xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 50, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                    ease: [0.6, 0.01, 0.05, 0.95],
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div> */}

            {/* Subtitle */}
            <motion.p
              className="text-lg md:text-xl text-muted-foreground tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              Technical Festival 2026
            </motion.p>

            {/* Loading bar */}
            <motion.div
              className="w-64 h-1 bg-muted rounded-full overflow-hidden"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[#E100FF] to-[#470DD0]"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 1.5,
                  delay: 1.4,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </div>

         
        </motion.div>
    </AnimatePresence>
  )
}
