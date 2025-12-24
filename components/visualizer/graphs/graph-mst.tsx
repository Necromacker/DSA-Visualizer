"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, RotateCcw, Activity } from "lucide-react"

interface Node {
    id: number;
    label: string;
    x: number;
    y: number;
}

interface Edge {
    from: number;
    to: number;
    weight: number;
}

const GraphMST = () => {
    const [nodes] = useState<Node[]>([
        { id: 0, label: "0", x: 100, y: 100 },
        { id: 1, label: "1", x: 300, y: 50 },
        { id: 2, label: "2", x: 500, y: 100 },
        { id: 3, label: "3", x: 100, y: 300 },
        { id: 4, label: "4", x: 300, y: 350 },
        { id: 5, label: "5", x: 500, y: 300 },
    ])

    const [edges] = useState<Edge[]>([
        { from: 0, to: 1, weight: 4 },
        { from: 0, to: 3, weight: 6 },
        { from: 1, to: 2, weight: 3 },
        { from: 1, to: 3, weight: 8 },
        { from: 1, to: 4, weight: 5 },
        { from: 2, to: 4, weight: 7 },
        { from: 2, to: 5, weight: 2 },
        { from: 3, to: 4, weight: 9 },
        { from: 4, to: 5, weight: 1 },
    ])

    const [mstEdges, setMstEdges] = useState<Edge[]>([])
    const [algorithm, setAlgorithm] = useState<"Prim" | "Kruskal">("Kruskal")
    const [isAnimating, setIsAnimating] = useState(false)
    const [totalCost, setTotalCost] = useState(0)
    const [rejectedEdges, setRejectedEdges] = useState<Edge[]>([])
    const [currentEdge, setCurrentEdge] = useState<Edge | null>(null)

    const reset = () => {
        setMstEdges([])
        setTotalCost(0)
        setIsAnimating(false)
        setRejectedEdges([])
        setCurrentEdge(null)
    }

    const runKruskal = async () => {
        reset()
        setIsAnimating(true)
        const sorted = [...edges].sort((a, b) => a.weight - b.weight)
        const parent = Array(nodes.length).fill(0).map((_, i) => i)

        const find = (i: number): number => {
            if (parent[i] === i) return i
            return find(parent[i])
        }

        const union = (i: number, j: number) => {
            const rootI = find(i)
            const rootJ = find(j)
            if (rootI !== rootJ) {
                parent[rootI] = rootJ
                return true
            }
            return false
        }

        let cost = 0
        let mst: Edge[] = []
        let rejected: Edge[] = []

        for (const edge of sorted) {
            setCurrentEdge(edge)
            await new Promise(r => setTimeout(r, 1000))

            if (find(edge.from) !== find(edge.to)) {
                union(edge.from, edge.to)
                mst.push(edge)
                cost += edge.weight
                setMstEdges([...mst])
                setTotalCost(cost)
            } else {
                rejected.push(edge)
                setRejectedEdges([...rejected])
            }
            setCurrentEdge(null)
            await new Promise(r => setTimeout(r, 500))
        }
        setIsAnimating(false)
    }

    const runPrim = async () => {
        reset()
        setIsAnimating(true)
        let cost = 0
        let mst: Edge[] = []
        let visited = new Set([0])

        while (visited.size < nodes.length) {
            let minEdge: Edge | null = null
            for (const edge of edges) {
                const hasFrom = visited.has(edge.from)
                const hasTo = visited.has(edge.to)
                if ((hasFrom && !hasTo) || (!hasFrom && hasTo)) {
                    if (!minEdge || edge.weight < minEdge.weight) {
                        minEdge = edge
                    }
                }
            }

            if (minEdge) {
                setCurrentEdge(minEdge)
                await new Promise(r => setTimeout(r, 1000))
                mst.push(minEdge)
                visited.add(minEdge.from)
                visited.add(minEdge.to)
                cost += minEdge.weight
                setMstEdges([...mst])
                setTotalCost(cost)
                setCurrentEdge(null)
                await new Promise(r => setTimeout(r, 500))
            } else break
        }
        setIsAnimating(false)
    }

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Minimum Spanning Tree (MST)</h1>
                <p className="text-muted-foreground">
                    Finding the subset of edges that connects all vertices together, without any cycles and with the minimum total edge weight.
                </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <Card className="xl:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-4">
                        <div className="flex gap-2">
                            <Button
                                variant={algorithm === "Kruskal" ? "default" : "outline"}
                                onClick={() => { setAlgorithm("Kruskal"); reset(); }}
                            >
                                Kruskal's
                            </Button>
                            <Button
                                variant={algorithm === "Prim" ? "default" : "outline"}
                                onClick={() => { setAlgorithm("Prim"); reset(); }}
                            >
                                Prim's
                            </Button>
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={algorithm === "Kruskal" ? runKruskal : runPrim} disabled={isAnimating} className="gap-2">
                                <Play className="h-4 w-4" /> Start
                            </Button>
                            <Button variant="outline" onClick={reset}>
                                <RotateCcw className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="flex justify-center bg-slate-50 dark:bg-slate-900 rounded-lg p-6 min-h-[450px]">
                        <svg width="600" height="400" className="overflow-visible">
                            {edges.map((edge, idx) => {
                                const fromNode = nodes.find(n => n.id === edge.from)!
                                const toNode = nodes.find(n => n.id === edge.to)!
                                const isMst = mstEdges.some(e => e.from === edge.from && e.to === edge.to)
                                const isCurrent = currentEdge?.from === edge.from && currentEdge?.to === edge.to
                                const isRejected = rejectedEdges.some(e => e.from === edge.from && e.to === edge.to)

                                return (
                                    <g key={`edge-${idx}`}>
                                        <motion.line
                                            x1={fromNode.x}
                                            y1={fromNode.y}
                                            x2={toNode.x}
                                            y2={toNode.y}
                                            stroke={isCurrent ? "hsl(var(--primary))" : isMst ? "hsl(var(--primary))" : isRejected ? "hsl(var(--destructive))" : "#94a3b8"}
                                            strokeWidth={isMst || isCurrent ? 4 : 2}
                                            strokeOpacity={isMst || isCurrent || isRejected ? 1 : 0.2}
                                            initial={{ pathLength: 1 }}
                                        />
                                        <rect
                                            x={(fromNode.x + toNode.x) / 2 - 12}
                                            y={(fromNode.y + toNode.y) / 2 - 12}
                                            width="24" height="24" rx="4"
                                            fill="white" stroke="#e2e8f0"
                                        />
                                        <text
                                            x={(fromNode.x + toNode.x) / 2}
                                            y={(fromNode.y + toNode.y) / 2}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            className="text-xs font-bold fill-slate-600"
                                        >
                                            {edge.weight}
                                        </text>
                                    </g>
                                )
                            })}
                            {nodes.map(node => {
                                const inMst = mstEdges.some(e => e.from === node.id || e.to === node.id)
                                return (
                                    <g key={node.id}>
                                        <circle
                                            cx={node.x}
                                            cy={node.y}
                                            r="18"
                                            fill={inMst ? "hsl(var(--primary))" : "hsl(var(--background))"}
                                            stroke="hsl(var(--primary))"
                                            strokeWidth="2"
                                        />
                                        <text
                                            x={node.x}
                                            y={node.y}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            className={`text-sm font-bold ${inMst ? "fill-[hsl(var(--primary-foreground))]" : "fill-[hsl(var(--foreground))]"}`}
                                        >
                                            {node.label}
                                        </text>
                                    </g>
                                )
                            })}
                        </svg>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center justify-between">
                                Total MST Cost
                                <Activity className="h-5 w-5 text-emerald-500" />
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400">
                                {totalCost}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Algorithm Detail</CardTitle>
                            <CardDescription>
                                {algorithm === "Kruskal" ? "Greedy edge-based: pick smallest weight edge that doesn't form a cycle." : "Greedy vertex-based: start from a node and pick current minimum outgoing edge to an unvisited node."}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {algorithm === "Kruskal" && (
                                <div className="text-sm">
                                    <p className="font-semibold mb-1">Checking edges in order:</p>
                                    <div className="flex flex-wrap gap-1">
                                        {[...edges].sort((a, b) => a.weight - b.weight).map((e, i) => {
                                            const isDone = mstEdges.concat(rejectedEdges).some(ed => ed.from === e.from && ed.to === e.to)
                                            return (
                                                <Badge key={i} variant={isDone ? "secondary" : "outline"} className="text-[10px]">
                                                    {e.weight}
                                                </Badge>
                                            )
                                        })}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default GraphMST
