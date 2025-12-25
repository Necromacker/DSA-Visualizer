"use client"

import { useState, useEffect } from "react"

import { useAVLTree } from "@/hooks/use-avl-tree"
import { AVLTreeDisplay } from "@/components/visualizer/search-trees/avl/avl-tree-display"
import { AVLTreeControls } from "@/components/visualizer/search-trees/avl/avl-tree-controls"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RefreshCw, History } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function AVLTreePage() {
    const { tree, isAnimating, rotationMessage, rotationHistory, highlightedNodes, insert, clear } = useAVLTree()
    const [isMounted, setIsMounted] = useState(false)
    useEffect(() => setIsMounted(true), [])

    if (!isMounted) return null

    return (
        <div className="container mx-auto">
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">AVL Tree Visualizer</h1>
                    <p className="text-muted-foreground">Self-balancing binary search trees with automatic rotations.</p>
                </div>
                <AnimatePresence>
                    {rotationMessage && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20 font-bold animate-pulse"
                        >
                            <RefreshCw className="h-4 w-4 animate-spin-slow" />
                            {rotationMessage}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <Tabs defaultValue="visualizer" className="w-full space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    <TabsTrigger value="info">Info</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            <AVLTreeControls
                                onInsert={insert}
                                onClear={clear}
                                isAnimating={isAnimating}
                            />

                            <Card className="flex-1 overflow-hidden flex flex-col min-h-[300px]">
                                <CardHeader className="py-3 bg-muted/10 border-b flex flex-row items-center gap-2">
                                    <History className="h-4 w-4 text-primary" />
                                    <CardTitle className="text-sm font-medium">Rotation History</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 flex-1 overflow-y-auto font-mono text-xs space-y-2">
                                    {rotationHistory.length === 0 ? (
                                        <div className="text-muted-foreground italic text-center py-4">
                                            No rotations yet.
                                        </div>
                                    ) : (
                                        rotationHistory.map((msg, i) => (
                                            <div key={i} className={cn(
                                                "border-l-2 pl-2 py-1 transition-all",
                                                i === 0 ? "border-primary text-primary bg-primary/5" : "border-muted-foreground/30 text-muted-foreground"
                                            )}>
                                                {msg}
                                            </div>
                                        ))
                                    )}
                                </CardContent>
                                <div className="p-3 bg-muted/5 border-t text-[10px] text-muted-foreground flex justify-between">
                                    <span>Threshold:</span>
                                    <span className="font-bold text-primary">|BF| &gt; 1</span>
                                </div>
                            </Card>
                        </div>

                        <div className="lg:col-span-8">
                            <AVLTreeDisplay tree={tree} highlightedNodes={highlightedNodes} />
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none mt-6">
                        <h1 className="text-2xl font-bold mb-4">AVL Tree Balance</h1>
                        <p>
                            An <span className="font-bold">AVL Tree</span> is a self-balancing binary search tree. For every node, the heights of its two child subtrees differ by at most one.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Rotations</h4>
                                <ul className="space-y-2 text-sm">
                                    <li><span className="font-bold">LL (Left Left):</span> Single right rotation.</li>
                                    <li><span className="font-bold">RR (Right Right):</span> Single left rotation.</li>
                                    <li><span className="font-bold">LR (Left Right):</span> Left rotation then right rotation.</li>
                                    <li><span className="font-bold">RL (Right Left):</span> Right rotation then left rotation.</li>
                                </ul>
                            </div>
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Balance Factor</h4>
                                <div className="text-sm">
                                    <div className="bg-background/50 p-2 rounded border border-primary/20 mb-2 font-mono">
                                        BF = Height(Left) - Height(Right)
                                    </div>
                                    A node is unbalanced if <span className="font-bold">BF &gt; 1</span> or <span className="font-bold">BF &lt; -1</span>.
                                </div>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
