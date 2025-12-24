"use client"

import { Handle, Position } from "reactflow"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function AVLTreeNode({ data }: { data: { value: number, balanceFactor: number, highlighted?: boolean } }) {
    const isUnbalanced = Math.abs(data.balanceFactor) > 1

    return (
        <div className="relative group">
            <Handle type="target" position={Position.Top} className="opacity-0" />

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={cn(
                    "w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-300 shadow-lg",
                    data.highlighted
                        ? "bg-primary border-primary text-primary-foreground scale-110 z-20"
                        : isUnbalanced
                            ? "bg-destructive border-destructive text-destructive-foreground"
                            : "bg-background border-primary text-foreground"
                )}
            >
                {data.value}

                {/* Balance Factor Badge */}
                <div className={cn(
                    "absolute -top-3 -right-3 w-6 h-6 rounded-full border text-[10px] flex items-center justify-center font-bold shadow-sm",
                    isUnbalanced
                        ? "bg-destructive text-destructive-foreground border-destructive"
                        : "bg-secondary text-secondary-foreground border-secondary/50"
                )}>
                    {data.balanceFactor}
                </div>
            </motion.div>

            <Handle type="source" position={Position.Bottom} className="opacity-0" />
        </div>
    )
}
