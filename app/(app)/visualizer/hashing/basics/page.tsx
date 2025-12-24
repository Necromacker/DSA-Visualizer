"use client"

import { HashingVisualizer } from "@/components/visualizer/hashing/hashing-visualizer"

export default function HashingBasicsPage() {
    return (
        <HashingVisualizer
            title="Hashing Basics"
            description="Learn how keys are mapped to indices using different hash functions."
            showLoadFactor={false}
            showStats={false}
            showResolutionSelect={false}
            allowedResolutions={[]}
            explanation={
                <div className="space-y-4">
                    <h3 className="text-xl font-bold">Core Concept</h3>
                    <p>
                        Hashing is the process of mapping data of any size to fixed-size values (indices) using a <strong>Hash Function</strong>.
                        This allows for O(1) average time complexity for searching, insertion, and deletion.
                    </p>
                </div>
            }
        />
    )
}
