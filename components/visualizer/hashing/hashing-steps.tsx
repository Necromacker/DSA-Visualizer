"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface HashingStepsProps {
    steps: string[]
    probeCount: number
    className?: string
}

export function HashingSteps({ steps, probeCount, className }: HashingStepsProps) {
    if (steps.length === 0) return (
        <Card className={cn("h-full", className)}>
            <CardHeader>
                <CardTitle className="text-sm font-medium">Calculation Details</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-sm italic">Insert a key to see the hash calculation steps.</p>
            </CardContent>
        </Card>
    )

    return (
        <Card className={cn("flex flex-col", className)}>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex justify-between items-center">
                    Calculation Details
                    {probeCount > 0 && (
                        <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded-full">
                            {probeCount} Probes
                        </span>
                    )}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 font-mono text-sm overflow-y-auto flex-1">
                <AnimatePresence mode="popLayout">
                    {steps.map((step, i) => (
                        <motion.div
                            key={`${step}-${i}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex gap-3 items-start"
                        >
                            <span className="text-muted-foreground shrink-0">{i + 1}.</span>
                            <span className={i === steps.length - 1 ? "text-primary font-bold" : ""}>
                                {step}
                            </span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </CardContent>
        </Card>
    )
}
