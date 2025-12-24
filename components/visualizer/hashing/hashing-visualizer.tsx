"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HashTable } from "./hashing-table"
import { HashingControls } from "./hashing-controls"
import { HashingSteps } from "./hashing-steps"
import { useHashing, HashFunctionType, CollisionResolutionType } from "@/hooks/use-hashing"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface HashingVisualizerProps {
    title: string
    description: string
    explanation?: React.ReactNode
    initialSize?: number
    allowedFunctions?: HashFunctionType[]
    allowedResolutions?: CollisionResolutionType[]
    showLoadFactor?: boolean
    showStats?: boolean
    showControls?: boolean
    showResolutionSelect?: boolean
    showFunctionsSelect?: boolean
    showInput?: boolean
    customFormula?: string
    clearButtonVariant?: "outline" | "destructive_light"
    customButtons?: { label: string, onClick: () => void }[]
}

const ALL_FUNCTIONS: HashFunctionType[] = ['division', 'multiplication', 'mid-square', 'folding', 'extraction', 'universal']

export function HashingVisualizer({
    title,
    description,
    explanation,
    initialSize = 10,
    allowedFunctions = ALL_FUNCTIONS,
    allowedResolutions,
    showLoadFactor = true,
    showStats = true,
    showControls = true,
    showResolutionSelect = true,
    showFunctionsSelect = true,
    showInput = true,
    customFormula,
    clearButtonVariant = "outline",
    customButtons
}: HashingVisualizerProps) {
    const { state, insert, clear } = useHashing(initialSize)
    const [activeTab, setActiveTab] = useState<string>(showFunctionsSelect ? allowedFunctions[0] : 'visualizer')

    const loadFactor = state.count / state.size

    const effectiveSteps = customFormula && state.steps.length > 0
        ? [customFormula]
        : state.steps

    const isInfoActive = activeTab === 'info'
    const currentMethod = allowedFunctions.includes(activeTab as HashFunctionType)
        ? (activeTab as HashFunctionType)
        : allowedFunctions[0]

    // Determine how many visualizer tabs to show
    const visualizerTabs = showFunctionsSelect ? allowedFunctions : [{ id: 'visualizer', label: 'Visualizer' }]

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
                <p className="text-muted-foreground">{description}</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-6">
                <TabsList className={cn(
                    "grid w-full h-auto",
                    explanation
                        ? (visualizerTabs.length > 1 ? "grid-cols-2 md:grid-cols-7" : "grid-cols-2")
                        : (visualizerTabs.length > 1 ? "grid-cols-2 md:grid-cols-6" : "hidden")
                )}>
                    {showFunctionsSelect ? (
                        allowedFunctions.map(fn => (
                            <TabsTrigger key={fn} value={fn} className="capitalize">
                                {fn.replace('-', ' ')}
                            </TabsTrigger>
                        ))
                    ) : (
                        <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    )}
                    {explanation && <TabsTrigger value="info">Info</TabsTrigger>}
                </TabsList>

                <TabsContent value={activeTab} className="mt-0">
                    {isInfoActive ? (
                        <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none mt-6">
                            {explanation}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-6">
                            {/* Controls and Stats */}
                            <div className="lg:col-span-4 flex flex-col gap-6">
                                <div className="space-y-6">
                                    {showControls && (
                                        <HashingControls
                                            onInsert={(key, _, res) => insert(key, currentMethod, res)}
                                            onClear={clear}
                                            availableResolutions={allowedResolutions}
                                            showResolution={showResolutionSelect}
                                            showFunctions={false}
                                            showInput={showInput}
                                            clearButtonVariant={clearButtonVariant}
                                            customButtons={customButtons}
                                        />
                                    )}

                                    {(showLoadFactor || showStats) && (
                                        <div className="bg-card p-6 rounded-xl border space-y-4">
                                            {showLoadFactor && (
                                                <div className="space-y-4">
                                                    <div className="flex justify-between items-center text-sm font-medium">
                                                        <span>Load Factor</span>
                                                        <span className={loadFactor > 0.7 ? "text-destructive" : "text-primary"}>
                                                            {(loadFactor * 100).toFixed(1)}%
                                                        </span>
                                                    </div>
                                                    <Progress value={loadFactor * 100} className="h-2" />
                                                </div>
                                            )}
                                            {showStats && (
                                                <div className="grid grid-cols-2 gap-4 text-sm pt-2">
                                                    <div className="bg-muted/50 p-2 rounded">
                                                        <p className="text-muted-foreground text-xs">Total Items</p>
                                                        <p className="font-bold">{state.count}</p>
                                                    </div>
                                                    <div className="bg-muted/50 p-2 rounded">
                                                        <p className="text-muted-foreground text-xs">Table Size</p>
                                                        <p className="font-bold">{state.size}</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 min-h-0">
                                    <HashingSteps steps={effectiveSteps} probeCount={state.probeCount} className="h-full" />
                                </div>
                            </div>

                            {/* Visualization area */}
                            <div className="lg:col-span-8">
                                <div className="bg-card border rounded-xl p-6 min-h-[600px] h-full flex flex-col">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-semibold">Hash Table</h2>
                                        {state.lastValue !== null && (
                                            <div className="flex items-center gap-2 text-sm bg-primary/10 text-primary px-3 py-1 rounded-full animate-in fade-in slide-in-from-top-2">
                                                <span>Last: </span>
                                                <span className="font-bold">{state.lastValue}</span>
                                                <span>→ Index </span>
                                                <span className="font-bold">{state.lastIndex}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 overflow-y-auto pr-2">
                                        <HashTable
                                            table={state.table}
                                            lastIndex={state.lastIndex}
                                            collision={state.collision}
                                            isChaining={allowedResolutions?.includes('chaining')}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    )
}
