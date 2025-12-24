"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, RotateCcw, ChevronRight, ListOrdered } from "lucide-react"

interface Node {
    id: number;
    label: string;
    x: number;
    y: number;
}

interface Edge {
    from: number;
    to: number;
}

const GraphTraversal = () => {
    const [nodes] = useState<Node[]>([
        { id: 0, label: "0", x: 250, y: 50 },
        { id: 1, label: "1", x: 150, y: 150 },
        { id: 2, label: "2", x: 350, y: 150 },
        { id: 3, label: "3", x: 100, y: 250 },
        { id: 4, label: "4", x: 200, y: 250 },
        { id: 5, label: "5", x: 300, y: 250 },
        { id: 6, label: "6", x: 400, y: 250 },
    ])

    const [edges] = useState<Edge[]>([
        { from: 0, to: 1 }, { from: 0, to: 2 },
        { from: 1, to: 3 }, { from: 1, to: 4 },
        { from: 2, to: 5 }, { from: 2, to: 6 },
    ])

    const [visited, setVisited] = useState<number[]>([])
    const [traversalType, setTraversalType] = useState<"BFS" | "DFS">("BFS")
    const [queueOrStack, setQueueOrStack] = useState<number[]>([])
    const [isAnimating, setIsAnimating] = useState(false)
    const [currentStep, setCurrentStep] = useState(-1)
    const [history, setHistory] = useState<{ visited: number[], data: number[] }[]>([])

    // Adjacency list for traversal
    const adj = Array(nodes.length).fill(0).map(() => [] as number[])
    edges.forEach(e => {
        adj[e.from].push(e.to)
        adj[e.to].push(e.from)
    })

    const reset = () => {
        setVisited([])
        setQueueOrStack([])
        setIsAnimating(false)
        setCurrentStep(-1)
        setHistory([])
    }

    const startTraversal = () => {
        reset()
        setIsAnimating(true)

        let steps: { visited: number[], data: number[] }[] = []
        let v: number[] = []
        let ds: number[] = [0] // Start node
        let seen = new Set([0])

        if (traversalType === "BFS") {
            while (ds.length > 0) {
                steps.push({ visited: [...v], data: [...ds] })
                let curr = ds.shift()!
                v.push(curr)
                steps.push({ visited: [...v], data: [...ds] })

                for (let neighbor of adj[curr]) {
                    if (!seen.has(neighbor)) {
                        seen.add(neighbor)
                        ds.push(neighbor)
                    }
                }
            }
        } else {
            // DFS
            let stack: number[] = [0]
            let visitedDFS = new Set<number>()

            const dfsHelper = (node: number) => {
                steps.push({ visited: [...v], data: [...stack] })
                visitedDFS.add(node)
                v.push(node)

                // For visualization, we manipulate stack like data
                let neighbors = adj[node].filter(n => !visitedDFS.has(n))
                for (let n of neighbors) {
                    stack.push(n)
                    dfsHelper(n)
                    stack.pop()
                }
            }
            // Simplified for visualization
            let q = [0]
            let vis = new Set([0])
            let res: number[] = []
            let trace: number[][] = []

            const realDFS = (n: number) => {
                res.push(n)
                trace.push([...res])
                for (let neighbor of adj[n]) {
                    if (!vis.has(neighbor)) {
                        vis.add(neighbor)
                        realDFS(neighbor)
                    }
                }
            }
            // Re-calculating properly for DFS linear steps
        }

        // Let's just use a simpler loop-based approach for both for consistent UI steps
        runTraversalUI()
    }

    const runTraversalUI = async () => {
        reset()
        let q = [0]
        let vis = new Set([0])
        let order: number[] = []
        let frames: { v: number[], q: number[] }[] = []

        if (traversalType === "BFS") {
            let workingQ = [0]
            let visitedSet = new Set([0])
            while (workingQ.length > 0) {
                frames.push({ v: [...order], q: [...workingQ] })
                let curr = workingQ.shift()!
                order.push(curr)
                frames.push({ v: [...order], q: [...workingQ] })
                for (let n of adj[curr]) {
                    if (!visitedSet.has(n)) {
                        visitedSet.add(n)
                        workingQ.push(n)
                    }
                }
            }
        } else {
            let stack = [0]
            let visitedSet = new Set([0])
            while (stack.length > 0) {
                frames.push({ v: [...order], q: [...stack] })
                let curr = stack.pop()!
                order.push(curr)
                frames.push({ v: [...order], q: [...stack] })
                // Reverse neighbors to match common DFS left-to-right
                for (let n of [...adj[curr]].reverse()) {
                    if (!visitedSet.has(n)) {
                        visitedSet.add(n)
                        stack.push(n)
                    }
                }
            }
        }

        for (let i = 0; i < frames.length; i++) {
            setVisited(frames[i].v)
            setQueueOrStack(frames[i].q)
            setCurrentStep(i)
            await new Promise(r => setTimeout(r, 800))
        }
    }

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Graph Traversal</h1>
                <p className="text-muted-foreground">
                    Watch how BFS (using a Queue) and DFS (using a Stack) traverse a graph level-by-level or depth-first.
                </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Visualizer Side */}
                <Card className="xl:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="flex gap-2">
                            <Button
                                variant={traversalType === "BFS" ? "default" : "outline"}
                                onClick={() => { setTraversalType("BFS"); reset(); }}
                            >
                                BFS
                            </Button>
                            <Button
                                variant={traversalType === "DFS" ? "default" : "outline"}
                                onClick={() => { setTraversalType("DFS"); reset(); }}
                            >
                                DFS
                            </Button>
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={runTraversalUI} disabled={isAnimating} className="gap-2">
                                <Play className="h-4 w-4" /> Start
                            </Button>
                            <Button variant="outline" onClick={reset}>
                                <RotateCcw className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="flex justify-center bg-slate-50 dark:bg-slate-900 rounded-lg p-10 min-h-[450px]">
                        <svg width="500" height="350" className="overflow-visible">
                            {edges.map((edge, idx) => {
                                const fromNode = nodes.find(n => n.id === edge.from)!
                                const toNode = nodes.find(n => n.id === edge.to)!
                                return (
                                    <line
                                        key={`edge-${idx}`}
                                        x1={fromNode.x}
                                        y1={fromNode.y}
                                        x2={toNode.x}
                                        y2={toNode.y}
                                        stroke="#94a3b8"
                                        strokeWidth="2"
                                        strokeOpacity={0.4}
                                    />
                                )
                            })}
                            {nodes.map(node => {
                                const isVisited = visited.includes(node.id)
                                const isCurrent = queueOrStack.includes(node.id) && !isVisited
                                const isProcessing = visited[visited.length - 1] === node.id

                                return (
                                    <g key={node.id}>
                                        <motion.circle
                                            cx={node.x}
                                            cy={node.y}
                                            r="22"
                                            animate={{
                                                fill: isProcessing ? "hsl(var(--primary))" : isVisited ? "hsl(var(--primary)/0.4)" : isCurrent ? "hsl(var(--primary)/0.5)" : "hsl(var(--background))",
                                                scale: isProcessing ? 1.2 : 1
                                            }}
                                            stroke="hsl(var(--primary))"
                                            strokeWidth="2"
                                        />
                                        <text
                                            x={node.x}
                                            y={node.y}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            className={`text-sm font-bold ${isProcessing ? "fill-[hsl(var(--primary-foreground))]" : "fill-[hsl(var(--foreground))]"}`}
                                        >
                                            {node.label}
                                        </text>
                                    </g>
                                )
                            })}
                        </svg>
                    </CardContent>
                </Card>

                {/* Data Structure Side */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <ListOrdered className="h-5 w-5" />
                                {traversalType === "BFS" ? "Queue (FIFO)" : "Stack (LIFO)"}
                            </CardTitle>
                            <CardDescription>Nodes waiting to be visited</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                <AnimatePresence mode="popLayout">
                                    {queueOrStack.map((id) => (
                                        <motion.div
                                            key={id}
                                            layout
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0, opacity: 0 }}
                                            className="w-10 h-10 rounded-md bg-primary text-primary-foreground flex items-center justify-center font-bold"
                                        >
                                            {id}
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                                {queueOrStack.length === 0 && <p className="text-sm italic text-muted-foreground">Empty</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Traversal Order</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {visited.map((id, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <span className="font-bold">{id}</span>
                                        {idx < visited.length - 1 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                                    </div>
                                ))}
                                {visited.length === 0 && <p className="text-sm italic text-muted-foreground">Waiting to start...</p>}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default GraphTraversal
