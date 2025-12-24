"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, MoveRight, Radio } from "lucide-react"

interface Node {
    id: number;
    x: number;
    y: number;
    label: string;
}

interface Edge {
    from: number;
    to: number;
}

const GraphBasics = () => {
    const [highlightType, setHighlightType] = useState<string | null>(null)
    const [isDirected, setIsDirected] = useState(false)
    const [nodes, setNodes] = useState<Node[]>([
        { id: 1, x: 100, y: 100, label: "A" },
        { id: 2, x: 300, y: 100, label: "B" },
        { id: 3, x: 200, y: 250, label: "C" },
        { id: 4, x: 400, y: 250, label: "D" },
    ])
    const [edges, setEdges] = useState<Edge[]>([
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 1 },
        { from: 2, to: 4 },
    ])

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Graph Basics</h1>
                <p className="text-muted-foreground">
                    Understanding vertices, edges, and the difference between directed and undirected graphs.
                </p>
            </div>

            <Tabs defaultValue="visualizer" className="w-full space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    <TabsTrigger value="info">Concepts</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                            <div className="flex flex-wrap gap-2">
                                <Button
                                    size="sm"
                                    variant={highlightType === "vertex" ? "default" : "outline"}
                                    onClick={() => setHighlightType(highlightType === "vertex" ? null : "vertex")}
                                >
                                    Vertex (Node)
                                </Button>
                                <Button
                                    size="sm"
                                    variant={highlightType === "edge" ? "default" : "outline"}
                                    onClick={() => setHighlightType(highlightType === "edge" ? null : "edge")}
                                >
                                    Edge (Connection)
                                </Button>
                                <Button
                                    size="sm"
                                    variant={isDirected ? "default" : "outline"}
                                    onClick={() => setIsDirected(!isDirected)}
                                    className="gap-2"
                                >
                                    {isDirected ? <ArrowRight className="h-4 w-4" /> : <MoveRight className="h-4 w-4" />}
                                    {isDirected ? "Directed" : "Undirected"}
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="flex justify-center bg-slate-50 dark:bg-slate-900 rounded-lg p-10 min-h-[400px]">
                            <svg width="500" height="350" className="overflow-visible">
                                <defs>
                                    <marker
                                        id="arrowhead"
                                        markerWidth="10"
                                        markerHeight="7"
                                        refX="25"
                                        refY="3.5"
                                        orient="auto"
                                    >
                                        <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                                    </marker>
                                </defs>

                                {/* Edges */}
                                {edges.map((edge, idx) => {
                                    const fromNode = nodes.find(n => n.id === edge.from)!
                                    const toNode = nodes.find(n => n.id === edge.to)!
                                    return (
                                        <motion.line
                                            key={`edge-${idx}`}
                                            x1={fromNode.x}
                                            y1={fromNode.y}
                                            x2={toNode.x}
                                            y2={toNode.y}
                                            stroke={highlightType === "edge" ? "hsl(var(--primary))" : "#94a3b8"}
                                            strokeWidth={highlightType === "edge" ? 4 : 2}
                                            markerEnd={isDirected ? "url(#arrowhead)" : ""}
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                        />
                                    )
                                })}

                                {/* Nodes */}
                                {nodes.map((node) => (
                                    <g key={node.id}>
                                        <motion.circle
                                            cx={node.x}
                                            cy={node.y}
                                            r="22"
                                            fill={highlightType === "vertex" ? "hsl(var(--primary))" : "hsl(var(--background))"}
                                            stroke="hsl(var(--primary))"
                                            strokeWidth="2"
                                            whileHover={{ scale: 1.1 }}
                                        />
                                        <text
                                            x={node.x}
                                            y={node.y}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            className={`select-none font-bold ${highlightType === "vertex" ? "fill-[hsl(var(--primary-foreground))]" : "fill-[hsl(var(--foreground))]"}`}
                                        >
                                            {node.label}
                                        </text>
                                    </g>
                                ))}
                            </svg>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="info" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Radio className="h-5 w-5 text-emerald-500" />
                                    Vertex (Node)
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    A fundamental unit of a graph. It represents an entity or a point (e.g., a city, a computer, or a user).
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <MoveRight className="h-5 w-5 text-emerald-500" />
                                    Edge (Connection)
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    A link between two vertices. It represents a relationship or a path between entities.
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <ArrowRight className="h-5 w-5 text-emerald-500" />
                                    Directed Graph
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    Edges have a specific direction (one-way). Represented by arrows (e.g., following on Twitter).
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Undirected vs Directed</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-4">
                                <Badge variant="secondary" className="px-4 py-1">Undirected</Badge>
                                <p className="text-sm">Relationship is mutual. If A is connected to B, B is automatically connected to A (e.g., Facebook friends).</p>
                            </div>
                            <div className="flex gap-4">
                                <Badge variant="secondary" className="px-4 py-1">Directed</Badge>
                                <p className="text-sm">Relationship is ordered. A points to B, but B does not necessarily point back to A.</p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default GraphBasics
