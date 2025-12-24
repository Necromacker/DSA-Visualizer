"use client"

import { useAVLTree } from "@/hooks/use-avl-tree"
import { AVLTreeDisplay } from "@/components/visualizer/search-trees/avl/avl-tree-display"
import { AVLTreeControls } from "@/components/visualizer/search-trees/avl/avl-tree-controls"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, RefreshCw } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

export default function AVLTreePage() {
    const { tree, isAnimating, rotationMessage, highlightedNodes, insert, clear } = useAVLTree()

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
                    <TabsTrigger value="info">Information</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            <AVLTreeControls
                                onInsert={insert}
                                onClear={clear}
                                isAnimating={isAnimating}
                            />

                            <Card className="flex-1">
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Rotation Log</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-sm text-muted-foreground italic">
                                        {rotationMessage
                                            ? `Applying ${rotationMessage}...`
                                            : "No active rotations. Tree is balanced."}
                                    </div>
                                    <div className="mt-4 space-y-2">
                                        <div className="flex justify-between items-center text-xs">
                                            <span>Threshold:</span>
                                            <Badge variant="outline">|BF| &gt; 1</Badge>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="lg:col-span-8">
                            <AVLTreeDisplay tree={tree} highlightedNodes={highlightedNodes} />
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none">
                        <h3 className="text-xl font-bold">AVL Tree Balance</h3>
                        <p>
                            An **AVL Tree** is a self-balancing binary search tree. For every node, the heights of its two child subtrees differ by at most one.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Rotations</h4>
                                <ul className="list-disc pl-4 space-y-2 text-sm">
                                    <li>**LL (Left Left):** Single right rotation.</li>
                                    <li>**RR (Right Right):** Single left rotation.</li>
                                    <li>**LR (Left Right):** Left rotation then right rotation.</li>
                                    <li>**RL (Right Left):** Right rotation then left rotation.</li>
                                </ul>
                            </div>
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Balance Factor</h4>
                                <p className="text-sm">
                                    **BF = Height(Left Subtree) - Height(Right Subtree)**
                                    <br />
                                    A node is unbalanced if **BF &gt; 1** or **BF &lt; -1**.
                                </p>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
