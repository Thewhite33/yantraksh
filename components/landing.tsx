'use client'
import React from 'react'
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'motion/react'

const springVars = {
    stiffness: 100,
    damping: 20
}

const Landing = () => {
    const { scrollYProgress } = useScroll()
    const maskSize = useSpring(useTransform(scrollYProgress, [0, 1], [14000, 400]), springVars)
    const maskPosition = useSpring(useTransform(scrollYProgress, [0, 1], [-1800, 100]), springVars)
    const imageScale = useSpring(useTransform(scrollYProgress, [0, 1], [1.3, 1]), springVars)
    const outerImageOpacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [1, 0]), springVars)
    const whiteFillOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1])

    const textOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])
    const arrowY = useTransform(scrollYProgress, [0, 0.1], [0, 50])

    const titleOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1])
    const titleY = useTransform(scrollYProgress, [0.85, 1], [50, 0])

    return (
        <div>
            <div className='h-[300vh] bg-[#111117]'>
                {/* Background image - fades out on scroll */}
                <motion.div
                    style={{
                        scale: imageScale,
                        opacity: outerImageOpacity
                    }}
                    className="fixed inset-0 h-full w-full bg-[url('/bg.png')] bg-cover bg-center"
                />

                {/* Text and Arrow - visible at bottom */}
                <motion.div
                    style={{ opacity: textOpacity }}
                    className="fixed bottom-5 left-0 right-0 flex flex-col items-center gap-4 pointer-events-none z-10"
                >
                    <p className="text-white text-lg font-bold tracking-wide uppercase">
                        Scroll to reveal
                    </p>

                    <motion.div
                        style={{ y: arrowY }}
                        animate={{ y: [0, 10, 0] }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="-mt-3"
                        >
                            <path d="M12 5v14M19 12l-7 7-7-7" />
                        </svg>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="fixed flex m-auto inset-0 w-full h-full [mask-image:url('/mask.svg')] [mask-repeat:no-repeat]"
                    style={{
                        maskSize: useMotionTemplate`${maskSize}px`,
                        maskPosition: useMotionTemplate`center ${maskPosition}px`,
                    }}
                >
                    <motion.div
                        style={{
                            scale: imageScale
                        }}
                        className="fixed inset-0 h-full w-full bg-[url('/bg.png')] bg-center bg-cover"
                    />
                    <motion.div
                        style={{
                            opacity: whiteFillOpacity
                        }}
                        className='fixed inset-0 h-full w-full bg-white pointer-events-none'
                    />
                </motion.div>

                <motion.div
                    style={{
                        opacity: titleOpacity,
                        y: titleY
                    }}
                    className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none"
                >
                    <div className="text-center">
                        <h1 className="text-6xl mt-52">
                            <span className="block bg-gradient-to-r from-[#ff6b4a] via-[#ffb366] to-[#ffd699] bg-clip-text text-transparent">
                                COMING MARCH 14, 2026
                            </span>
                        </h1>

                        <button className="mt-12 px-10 py-4 text-xl font-bold text-[#1a1a24] bg-gradient-to-r from-[#ff6b4a] via-[#ffb366] to-[#ffd699] rounded-full hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-2xl">
                            REGISTER NOW
                        </button>
                    </div>
                </motion.div>
            </div>
            
        </div>
    )
}

export default Landing