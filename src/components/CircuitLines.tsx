import { motion } from "framer-motion";

export default function CircuitLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {/* Horizontal circuit lines */}
      {[15, 35, 55, 75, 90].map((top, i) => (
        <div key={`h-${i}`} className="absolute left-0 right-0" style={{ top: `${top}%` }}>
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
            className="absolute top-0 w-20 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          />
          {/* Nodes */}
          {[20, 50, 80].map((left, j) => (
            <motion.div
              key={j}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, delay: (i + j) * 0.3 }}
              className="absolute -top-1 w-2 h-2 rounded-full bg-primary/50"
              style={{ left: `${left}%` }}
            />
          ))}
        </div>
      ))}

      {/* Vertical circuit lines */}
      {[25, 50, 75].map((left, i) => (
        <div key={`v-${i}`} className="absolute top-0 bottom-0" style={{ left: `${left}%` }}>
          <div className="w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
          <motion.div
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "linear", delay: i * 0.7 }}
            className="absolute left-0 h-16 w-px bg-gradient-to-b from-transparent via-primary to-transparent"
          />
        </div>
      ))}
    </div>
  );
}
