"use client"

import { useHashing } from "@/hooks/use-hashing"
import { HashTable } from "@/components/visualizer/hashing/hashing-table"
import { HashingControls } from "@/components/visualizer/hashing/hashing-controls"
import { HashingSteps } from "@/components/visualizer/hashing/hashing-steps"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LinearProbingPage() {
    const { state, insert, clear } = useHashing(10)
    const PRESET_KEYS = [5, 15, 25, 35]

    const customButtons = PRESET_KEYS.map(key => ({
        label: `Insert ${key}`,
        onClick: () => insert(key, 'division', 'linear')
    }))

    const explanation = (
        <div className="space-y-4">
            <h3 className="text-xl font-bold">Linear Probing</h3>
            <p>
                Linear Probing is an open addressing technique where, upon a collision, the algorithm searches for the next available slot sequentially.
            </p>
            <p className="font-mono bg-muted p-4 rounded-lg text-center">
                New Index = (Initial Index + i) % Table Size
            </p>
            <p>Where <i>i</i> is the probe number (0, 1, 2...). This technique is simple but can lead to <strong>primary clustering</strong>, where long runs of occupied slots build up.</p>
        </div>
    )

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Linear Probing</h1>
                <p className="text-muted-foreground">Sequential search for the next available bucket.</p>
            </div>

            <Tabs defaultValue="linear" className="w-full space-y-6">
                <TabsList className="grid w-full grid-cols-2 h-auto">
                    <TabsTrigger value="linear">Linear Probing</TabsTrigger>
                    <TabsTrigger value="info">Info</TabsTrigger>
                </TabsList>

                <TabsContent value="linear" className="space-y-6 mt-0">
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
