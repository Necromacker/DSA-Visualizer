"use client"

import { useState, useEffect } from "react"
import { useHeap } from "@/hooks/use-heap"
import { HeapDisplay } from "@/components/visualizer/search-trees/heap/heap-display"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Trash2, ArrowBigDown, Binary } from "lucide-react"
import { cn } from "@/lib/utils"

export default function HeapPage() {
    const { heap, insert, deleteRoot, clear, highlightedIndices, isAnimating, logs } = useHeap()
    const [val, setVal] = useState("")
    const [isMounted, setIsMounted] = useState(false)
    useEffect(() => { setIsMounted(true) }, [])

    if (!isMounted) return null

    const handleInsert = (e: React.FormEvent) => {
        e.preventDefault()
        const num = parseInt(val)
        if (!isNaN(num)) {
            insert(num)
            setVal("")
        }
    }

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Heap Visualizer</h1>
                <p className="text-muted-foreground">Complete binary tree where parent is always larger than children (Max-Heap).</p>
            </div>

            <Tabs defaultValue="visualizer" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    <TabsTrigger value="info">Info</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-6">
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Heap Controls</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <form onSubmit={handleInsert} className="space-y-2">
                                        <Label htmlFor="heap-val">Insert Value</Label>
                                        <div className="flex gap-2">
                                            <Input
                                                id="heap-val"
                                                type="number"
                                                value={val}
                                                onChange={(e) => setVal(e.target.value)}
                                                placeholder="e.g. 50"
                                                disabled={isAnimating}
                                            />
                                            <Button type="submit" disabled={isAnimating || !val}>
                                                <Plus className="h-4 w-4 mr-2" /> Insert
                                            </Button>
                                        </div>
                                    </form>

                                    <Button variant="secondary" className="w-full" onClick={deleteRoot} disabled={isAnimating || heap.length === 0}>
                                        <ArrowBigDown className="h-4 w-4 mr-2" /> Extract Max (Delete Root)
                                    </Button>

                                    <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10 border-destructive/20 mt-2" onClick={clear} disabled={isAnimating}>
                                        <Trash2 className="h-4 w-4 mr-2" /> Clear Heap
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card className="flex-1 overflow-hidden flex flex-col min-h-[200px]">
                                <CardHeader className="py-3 items-center border-b bg-muted/10">
                                    <CardTitle className="text-sm font-medium">Heapification Log</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1 p-4 overflow-y-auto space-y-2">
                                    <div className="bg-muted/30 rounded-lg p-3 font-mono text-xs space-y-1 h-[150px]">
                                        {logs.map((log, i) => (
                                            <div key={i} className="border-l-2 border-primary/50 pl-2 py-0.5 text-muted-foreground">
                                                {log}
                                            </div>
                                        ))}
                                        {logs.length === 0 && <span className="text-muted-foreground">Insert data to see heap logic.</span>}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="lg:col-span-8 flex flex-col gap-6">
                            {/* Array View */}
                            <Card className="min-h-[140px]">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                                        <Binary className="h-4 w-4" /> Array Representation
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {heap.map((val, idx) => (
                                            <div
                                                key={idx}
                                                className={cn(
                                                    "flex flex-col items-center justify-center border-2 rounded-lg transition-all duration-300",
                                                    highlightedIndices.includes(idx)
                                                        ? "bg-primary border-primary text-primary-foreground scale-110 shadow-lg"
                                                        : "bg-background border-primary/20 text-foreground"
                                                )}
                                            >
                                                <div className="px-3 py-2 font-bold text-lg min-w-[3rem] text-center">{val}</div>
                                                <div className="text-[10px] bg-muted w-full text-center py-0.5 border-t border-primary/10 text-muted-foreground">
                                                    {idx}
                                                </div>
                                            </div>
                                        ))}
                                        {heap.length === 0 && <div className="text-muted-foreground italic text-sm">Empty Array</div>}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Tree View */}
                            <HeapDisplay heap={heap} highlightedIndices={highlightedIndices} />
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none mt-6">
                        <h3 className="text-xl font-bold font-bold font-bold">What is a Heap?</h3>
                        <p>
                            A <span className="font-bold">Heap</span> is a specialized tree-based data structure which is a complete binary tree that satisfies the heap property. In a <span className="font-bold">Max-Heap</span>, for any given node I, the value of I is greater than or equal to the values of its children.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Array Logic</h4>
                                <p className="text-sm">
                                    Heaps are typically stored in an array to save space. For a node at index <span className="font-bold">i</span>:
                                </p>
                                <ul className="list-disc pl-4 space-y-1 text-xs">
                                    <li><span className="font-bold">Parent:</span> (i - 1) / 2</li>
                                    <li><span className="font-bold">Left Child:</span> 2 * i + 1</li>
                                    <li><span className="font-bold">Right Child:</span> 2 * i + 2</li>
                                </ul>
                            </div>
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Performance</h4>
                                <ul className="space-y-2 text-sm text-slate-300">
                                    <li><span className="font-bold">Insert:</span> O(log N)</li>
                                    <li><span className="font-bold">Delete Max:</span> O(log N)</li>
                                    <li><span className="font-bold">Heap Sort:</span> O(N log N)</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
