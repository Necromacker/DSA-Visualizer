"use client"

import { HashingVisualizer } from "@/components/visualizer/hashing/hashing-visualizer"

export default function RehashingPage() {
    return (
        <HashingVisualizer
            title="Load Factor & Rehashing"
            description="Monitor table congestion and resize dynamically."
            initialSize={10}
            showStats={false}
            showResolutionSelect={false}
            showFunctionsSelect={false}
            customFormula="Load Factor (λ) = Number of Keys / Table Size"
            explanation={
                <div className="space-y-4">
                    <h3 className="text-xl font-bold">What is Load Factor?</h3>
                    <p className="bg-muted p-4 rounded-lg font-mono text-center">
                        Load Factor (λ) = Number of stored items / Total Table Size
                    </p>
                    <p>
                        When the load factor exceeds a threshold (typically 0.7 or 0.75), performance degrades due to frequent collisions.
                        <strong> Rehashing</strong> involves creating a larger table (usually double the size and prime) and re-inserting all existing keys.
                    </p>
                </div>
            }
        />
    )
}
