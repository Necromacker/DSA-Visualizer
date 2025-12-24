"use client"

import { useHashing, HashFunctionType, CollisionResolutionType } from "@/hooks/use-hashing"
import { HashTable } from "@/components/visualizer/hashing/hashing-table"
import { HashingControls } from "@/components/visualizer/hashing/hashing-controls"
import { HashingSteps } from "@/components/visualizer/hashing/hashing-steps"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface CollisionSectionProps {
    title: string
    description: string
    resolution: CollisionResolutionType
    presetKeys: number[]
}

function CollisionSection({ title, description, resolution, presetKeys }: CollisionSectionProps) {
    const { state, insert, clear } = useHashing(10)

    const customButtons = presetKeys.map(key => ({
        label: `Insert ${key}`,
        onClick: () => insert(key, 'division', resolution)
    }))

    return (
        <Card className="border-2">
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <p className="text-sm text-muted-foreground">{description}</p>
            </CardHeader>
            <CardContent className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-4">
                    <HashingControls
                        onInsert={() => { }}
                        onClear={clear}
                        showInput={false}
                        showResolution={false}
                        showFunctions={false}
                        customButtons={customButtons}
                    />
                    <HashingSteps steps={state.steps} probeCount={state.probeCount} />
                </div>
                <div className="lg:col-span-8 bg-muted/30 rounded-xl p-4">
                    <HashTable
                        table={state.table}
                        lastIndex={state.lastIndex}
                        collision={state.collision}
                        isChaining={resolution === 'chaining'}
                    />
                </div>
            </CardContent>
        </Card>
    )
}

export default function CollisionResolutionPage() {
    const PRESET_KEYS = [5, 15, 25, 35]

    return (
        <div className="container mx-auto pb-10 space-y-12">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Collision Resolution Techniques</h1>
                <p className="text-muted-foreground">Observe how different methods handle keys mapping to the same index (Division hash, size 10).</p>
            </div>

            <div className="space-y-12">
                <CollisionSection
                    title="Linear Probing"
                    description="Formula: (hash + i) % size. Checks consecutive slots."
                    resolution="linear"
                    presetKeys={PRESET_KEYS}
                />

                <CollisionSection
                    title="Quadratic Probing"
                    description="Formula: (hash + i²) % size. Reduces clustering by jumping further."
                    resolution="quadratic"
                    presetKeys={PRESET_KEYS}
                />

                <CollisionSection
                    title="Double Hashing"
                    description="Formula: (hash1 + i * hash2) % size. Uses a second hash for jump size."
                    resolution="double"
                    presetKeys={PRESET_KEYS}
                />

                <CollisionSection
                    title="Chaining"
                    description="Creates a linked list at each index. No limit on entries per bucket."
                    resolution="chaining"
                    presetKeys={PRESET_KEYS}
                />
            </div>
        </div>
    )
}
