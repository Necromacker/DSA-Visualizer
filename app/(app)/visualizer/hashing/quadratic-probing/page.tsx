"use client"

import { useHashing } from "@/hooks/use-hashing"
import { HashTable } from "@/components/visualizer/hashing/hashing-table"
import { HashingControls } from "@/components/visualizer/hashing/hashing-controls"
import { HashingSteps } from "@/components/visualizer/hashing/hashing-steps"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function QuadraticProbingPage() {
    const { state, insert, clear } = useHashing(10)
    const PRESET_KEYS = [5, 15, 25, 35]

    const customButtons = PRESET_KEYS.map(key => ({
        label: `Insert ${key}`,
        onClick: () => insert(key, 'division', 'quadratic')
    }))

    const explanation = (
        <div className="space-y-4">
            <h3 className="text-xl font-bold">Quadratic Probing</h3>
            <p>
                Quadratic Probing reduces primary clustering by jumping further from the original hash index using a quadratic function.
            </p>
            <p className="font-mono bg-muted p-4 rounded-lg text-center">
                New Index = (Initial Index + i²) % Table Size
            </p>
            <p>
                Where <i>i</i> is the probe number. While it avoids primary clustering, it can still suffer from <strong>secondary clustering</strong> (keys that hash to the same initial index follow the same probe sequence).
            </p>
        </div>
    )

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Quadratic Probing</h1>
                <p className="text-muted-foreground">Using quadratic patterns to resolve collisions.</p>
            </div>

            <Tabs defaultValue="quadratic" className="w-full space-y-6">
                <TabsList className="grid w-full grid-cols-2 h-auto">
                    <TabsTrigger value="quadratic">Quadratic Probing</TabsTrigger>
                    <TabsTrigger value="info">Info</TabsTrigger>
                </TabsList>

                <TabsContent value="quadratic" className="space-y-6 mt-0">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-6">
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            <HashingControls
                                onInsert={() => { }}
                                onClear={clear}
                                showInput={false}
                                showResolution={false}
                                showFunctions={false}
                                customButtons={customButtons}
                            />
                            <div className="flex-1">
                                <HashingSteps steps={state.steps} probeCount={state.probeCount} className="h-full" />
                            </div>
                        </div>
                        <div className="lg:col-span-8">
                            <div className="bg-card border rounded-xl p-6 min-h-[500px] h-full flex flex-col">
                                <HashTable
                                    table={state.table}
                                    lastIndex={state.lastIndex}
                                    collision={state.collision}
                                />
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info" className="space-y-6 mt-0">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none mt-6">
                        {explanation}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
