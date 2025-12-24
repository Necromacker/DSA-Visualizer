"use client"

import { useHashing } from "@/hooks/use-hashing"
import { HashTable } from "@/components/visualizer/hashing/hashing-table"
import { HashingControls } from "@/components/visualizer/hashing/hashing-controls"
import { HashingSteps } from "@/components/visualizer/hashing/hashing-steps"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ChainingPage() {
    const { state, insert, clear } = useHashing(10)
    const PRESET_KEYS = [5, 15, 25, 35]

    const customButtons = PRESET_KEYS.map(key => ({
        label: `Insert ${key}`,
        onClick: () => insert(key, 'division', 'chaining')
    }))

    const explanation = (
        <div className="space-y-4">
            <h3 className="text-xl font-bold">Chaining (Open Hashing)</h3>
            <p>
                In Chaining, instead of searching for a new slot in the table, each bucket index holds a reference to a linked list of all elements that hash to that index.
            </p>
            <div className="bg-background/50 p-4 rounded-lg border border-primary/20">
                <h4 className="font-bold text-primary mb-2">Advantages</h4>
                <ul className="list-disc pl-4 text-sm space-y-1">
                    <li>The table never "fills up" completely.</li>
                    <li>Simple to delete elements.</li>
                    <li>Less dependent on a "perfect" hash function compared to probing.</li>
                </ul>
            </div>
        </div>
    )

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Chaining</h1>
                <p className="text-muted-foreground">External linked lists for handling collisions.</p>
            </div>

            <Tabs defaultValue="chaining" className="w-full space-y-6">
                <TabsList className="grid w-full grid-cols-2 h-auto">
                    <TabsTrigger value="chaining">Chaining</TabsTrigger>
                    <TabsTrigger value="info">Info</TabsTrigger>
                </TabsList>

                <TabsContent value="chaining" className="space-y-6 mt-0">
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
                                    isChaining={true}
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
