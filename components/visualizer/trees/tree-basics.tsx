"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const TreeBasics = () => {
    const [highlightType, setHighlightType] = useState<string | null>(null)

    const nodes = [
        { id: 1, x: 250, y: 50, label: "1", type: "root", level: 0 },
        { id: 2, x: 150, y: 130, label: "2", type: "internal", level: 1 },
        { id: 3, x: 350, y: 130, label: "3", type: "internal", level: 1 },
        { id: 4, x: 100, y: 210, label: "4", type: "leaf", level: 2 },
        { id: 5, x: 200, y: 210, label: "5", type: "leaf", level: 2 },
        { id: 6, x: 300, y: 210, label: "6", type: "internal", level: 2 },
        { id: 7, x: 400, y: 210, label: "7", type: "leaf", level: 2 },
        { id: 8, x: 250, y: 290, label: "8", type: "leaf", level: 3 },
    ]

    const edges = [
        { from: 1, to: 2 },
        { from: 1, to: 3 },
        { from: 2, to: 4 },
        { from: 2, to: 5 },
        { from: 3, to: 6 },
        { from: 3, to: 7 },
        { from: 6, to: 8 },
    ]

    const isHighlighted = (node: any) => {
        if (!highlightType) return false
        if (highlightType === "root") return node.type === "root"
        if (highlightType === "leaf") return node.type === "leaf"
        if (highlightType === "level") return true
        if (highlightType === "height") {
            // Highlight longest path to define height
            return [1, 3, 6, 8].includes(node.id)
        }
        if (highlightType === "depth") {
            // Highlight path to a specific node (e.g., node 8) to show its depth
            return [1, 3, 6, 8].includes(node.id)
        }
        return false
    }

    const getEdgeHighlight = (edge: any) => {
        if (highlightType === "height" || highlightType === "depth") {
            const pathNodes = [1, 3, 6, 8]
            const fromIdx = pathNodes.indexOf(edge.from)
            const toIdx = pathNodes.indexOf(edge.to)
            return fromIdx !== -1 && toIdx !== -1 && Math.abs(fromIdx - toIdx) === 1
        }
        return false
    }

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Tree Basics</h1>
                <p className="text-muted-foreground">
                    Fundamental concepts of trees: roots, nodes, levels, height, and depth.
                </p>
            </div>

            <Tabs defaultValue="visualizer" className="w-full space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    <TabsTrigger value="info">Information</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 ">
                            <CardTitle className="text-base font-medium">Interactive Diagram</CardTitle>
                            <div className="flex flex-wrap gap-2">
                                <Button
                                    size="sm"
                                    variant={highlightType === "root" ? "default" : "outline"}
                                    onClick={() => setHighlightType(highlightType === "root" ? null : "root")}
                                >
                                    Root
                                </Button>
                                <Button
                                    size="sm"
                                    variant={highlightType === "leaf" ? "default" : "outline"}
                                    onClick={() => setHighlightType(highlightType === "leaf" ? null : "leaf")}
                                >
                                    Leaves
                                </Button>
                                <Button
                                    size="sm"
                                    variant={highlightType === "level" ? "default" : "outline"}
                                    onClick={() => setHighlightType(highlightType === "level" ? null : "level")}
                                >
                                    Levels
                                </Button>
                                <Button
                                    size="sm"
                                    variant={highlightType === "height" ? "default" : "outline"}
                                    onClick={() => setHighlightType(highlightType === "height" ? null : "height")}
                                >
                                    Height
                                </Button>
                                <Button
                                    size="sm"
                                    variant={highlightType === "depth" ? "default" : "outline"}
                                    onClick={() => setHighlightType(highlightType === "depth" ? null : "depth")}
                                >
                                    Depth
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="flex justify-center bg-slate-50 dark:bg-slate-900 rounded-lg p-10 min-h-[400px]">
                            <svg width="500" height="350" className="overflow-visible">
                                {/* Edges */}
                                {edges.map((edge, idx) => {
                                    const fromNode = nodes.find(n => n.id === edge.from)!
                                    const toNode = nodes.find(n => n.id === edge.to)!
                                    const highlighted = getEdgeHighlight(edge)
                                    return (
                                        <motion.line
                                            key={`edge-${idx}`}
                                            x1={fromNode.x}
                                            y1={fromNode.y}
                                            x2={toNode.x}
                                            y2={toNode.y}
                                            stroke={highlighted ? "hsl(var(--primary))" : "#94a3b8"}
                                            strokeWidth={highlighted ? 3 : 2}
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    )
                                })}

                                {/* Nodes */}
                                {nodes.map((node) => {
                                    const highlighted = isHighlighted(node)
                                    return (
                                        <g key={node.id}>
                                            <motion.circle
                                                cx={node.x}
                                                cy={node.y}
                                                r="20"
                                                fill="hsl(var(--background))"
                                                stroke="hsl(var(--primary))"
                                                strokeWidth="2"
                                                whileHover={{ scale: 1.1 }}
                                                transition={{ type: "spring", stiffness: 300 }}
                                            />
                                            <text
                                                x={node.x}
                                                y={node.y}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                                fill="hsl(var(--foreground))"
                                                className="select-none font-bold text-sm"
                                            >
                                                {node.label}
                                            </text>

                                            <AnimatePresence>
                                                {highlightType === "level" && (
                                                    <motion.text
                                                        initial={{ opacity: 0, y: node.y - 35 }}
                                                        animate={{ opacity: 1, y: node.y - 30 }}
                                                        exit={{ opacity: 0 }}
                                                        x={node.x}
                                                        y={node.y - 30}
                                                        textAnchor="middle"
                                                        className="text-[10px] font-bold fill-emerald-600 dark:fill-emerald-400"
                                                    >
                                                        L{node.level}
                                                    </motion.text>
                                                )}
                                            </AnimatePresence>
                                        </g>
                                    )
                                })}
                            </svg>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="info" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold">Structural Concepts</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 gap-3 text-sm">
                                    <div className="flex items-start gap-2">
                                        <Badge variant="outline">Root</Badge>
                                        <p>The topmost node in the tree. It has no parent.</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <Badge variant="outline">Parent</Badge>
                                        <p>A node that has one or more child nodes connected to it.</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <Badge variant="outline">Child</Badge>
                                        <p>A node that is a descendant of another node.</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <Badge variant="outline">Leaf</Badge>
                                        <p>A node that has no children.</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <Badge variant="outline">Siblings</Badge>
                                        <p>Nodes that share the same parent.</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <Badge variant="outline">Internal</Badge>
                                        <p>Any node that has at least one child (non-leaf).</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <Badge variant="outline">Subtree</Badge>
                                        <p>A node and all of its descendants forms a subtree.</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <Badge variant="outline">Degree</Badge>
                                        <p>The number of children a node has.</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold">Metrics & Properties</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <h4 className="font-semibold text-sm">Level</h4>
                                    <p className="text-sm text-muted-foreground">The level of a node is the number of edges from the root to that node. Root is at level 0.</p>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="font-semibold text-sm">Height</h4>
                                    <p className="text-sm text-muted-foreground">The length of the longest path from a node to a leaf.</p>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="font-semibold text-sm">Depth</h4>
                                    <p className="text-sm text-muted-foreground">The number of edges from the root to the node. Similar to level.</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default TreeBasics
