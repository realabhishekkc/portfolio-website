"use client"

import { motion } from "framer-motion"

interface TimelineItemProps {
  title: string
  subtitle: string
  period: string
  description: string
  isLast?: boolean
}

export default function TimelineItem({ title, subtitle, period, description, isLast = false }: TimelineItemProps) {
  return (
    <div className="relative pl-8 sm:pl-12">
      {/* Timeline line */}
      {!isLast && <div className="absolute top-7 left-4 sm:left-6 h-full w-0.5 bg-muted-foreground/20"></div>}

      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
        className="absolute top-5 left-3 sm:left-5 h-3 w-3 rounded-full bg-primary"
      ></motion.div>

      <div className="mb-6">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
            <h3 className="text-xl font-bold">{title}</h3>
            <span className="text-sm text-muted-foreground">{period}</span>
          </div>
          <p className="text-muted-foreground mb-2">{subtitle}</p>
          <p className="text-muted-foreground">{description}</p>
        </motion.div>
      </div>
    </div>
  )
}
