"use client"

import { Handle, Position } from "reactflow"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function TrieNodeView({ data }: { data: { char: string, isEnd: boolean, highlighted?: boolean } }) {
    return (
        <div className="relative group">
            <Handle type="target" position={Position.Top} className="opacity-0" />

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={cn(
                    "w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-300",
                    data.highlighted
                        ? "bg-primary border-primary text-primary-foreground scale-110 shadow-lg z-20"
                        : data.isEnd
                            ? "bg-secondary border-primary/50 text-foreground ring-2 ring-primary/20 ring-offset-2 ring-offset-background"
                            : data.char === ""
                                ? "bg-muted border-muted-foreground/30 text-muted-foreground" // Root node
                                : "bg-background border-primary/30 text-foreground"
                )}
            >
                {data.char === "" ? "•" : data.char.toUpperCase()}
            </motion.div>

            <Handle type="source" position={Position.Bottom} className="opacity-0" />
        </div>
    )
}
