"use client"

import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

interface HashTableProps {
    table: (number | number[] | null)[]
    lastIndex: number | null
    collision: boolean
    isChaining?: boolean
}

export function HashTable({ table, lastIndex, collision, isChaining = false }: HashTableProps) {
    return (
        <div className="flex flex-col gap-2 w-full max-w-2xl mx-auto">
            <div className="grid grid-cols-1 gap-1">
                {table.map((item, index) => (
                    <motion.div
                        key={index}
                        layout
                        className={cn(
                            "flex items-center border rounded-md p-2 transition-colors",
                            lastIndex === index && collision && "bg-destructive/10 border-destructive",
                            lastIndex === index && !collision && "bg-primary/10 border-primary",
                            lastIndex !== index && "bg-card"
                        )}
                    >
                        <div className="w-12 text-center font-mono text-muted-foreground border-r mr-4">
                            {index}
                        </div>
                        <div className="flex-1 flex gap-2 overflow-x-auto min-h-[40px] items-center">
                            <AnimatePresence mode="popLayout">
                                {item === null ? (
                                    <span className="text-muted-foreground/30 italic text-sm">empty</span>
                                ) : Array.isArray(item) ? (
                                    <div className="flex items-center">
                                        {item.map((val, i) => (
                                            <div key={`${val}-${i}`} className="flex items-center">
                                                <motion.div
                                                    initial={{ scale: 0, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    className="bg-secondary text-secondary-foreground px-3 py-1 rounded"
                                                >
                                                    {val}
                                                </motion.div>
                                                {i < item.length - 1 && (
                                                    <div className="mx-2 text-muted-foreground select-none">
                                                        <svg width="20" height="10" viewBox="0 0 20 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M0 5H18M18 5L14 1M18 5L14 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <motion.div
                                        key={item}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="bg-secondary text-secondary-foreground px-3 py-1 rounded w-full text-center"
                                    >
                                        {item}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        {lastIndex === index && collision && (
                            <motion.span
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-destructive text-xs font-bold uppercase ml-2 px-2 py-1 bg-destructive/10 rounded"
                            >
                                Collision!
                            </motion.span>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
