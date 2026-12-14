'use client'
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

function TiltCard({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const mouseXSpring = useSpring(x)
    const mouseYSpring = useSpring(y)
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const xPct = (e.clientX - rect.left) / rect.width - 0.5
        const yPct = (e.clientY - rect.top) / rect.height - 0.5
        x.set(xPct)
        y.set(yPct)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="border border-border rounded-xl overflow-hidden flex flex-col"
        >
            {children}
        </motion.div>
    )
}

export default function WorkCards() {
    return (
        <section id="work" className="py-24">
            <p className="font-mono text-xs tracking-widest uppercase text-muted mb-8">Current Focus</p>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

                <TiltCard>
                    <a href="https://github.com/DakuwoN/custom-java-data-structures" target="_blank" rel="noopener noreferrer" className="flex flex-col gap-3 px-8 py-6 h-full">
                        <h2 className="font-serif text-lg xl:text-xl text-text">Custom Java Data Structures</h2>
                        <p className="font-mono text-xs leading-relaxed text-muted flex-1">Core data structures implemented from scratch in Java — array list, linked list, stack, queue, binary search tree, quicksort/mergesort — plus a student record database application. CSE 205 coursework, published on GitHub.</p>
                        <span className="font-mono text-xs text-text">View on GitHub →</span>
                    </a>
                </TiltCard>

                <TiltCard>
                    <div className="flex flex-col gap-3 px-8 py-6">
                        <h2 className="font-serif text-xl text-text">CSE 110 Teaching Assistant</h2>
                        <p className="font-mono text-xs leading-relaxed text-muted flex-1">Undergraduate teaching assistant for CSE 110, Principles of Programming, at Arizona State University in Spring 2027.</p>
                    </div>
                </TiltCard>

                <TiltCard>
                    <div className="flex flex-col gap-3 px-8 py-6">
                        <h2 className="font-serif text-xl text-text">ASU AI Society</h2>
                        <p className="font-mono text-xs leading-relaxed text-muted flex-1">Collaborations Officer for ASU&apos;s AI Society, connecting the society with networking events and partner organizations.</p>
                    </div>
                </TiltCard>

            </div>
        </section>
    )
}
