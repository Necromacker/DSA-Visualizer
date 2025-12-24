"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

const TreeTypes = () => {
    const [activeTab, setActiveTab] = useState("binary")

    const treeData: Record<string, { nodes: any[], edges: any[], description: string }> = {
        // ... (data remains the same)
        general: {
            description: "A tree where each node can have any number of children. No restriction on the degree of nodes.",
            nodes: [
                { id: 1, x: 250, y: 50, label: "R" },
                { id: 2, x: 100, y: 150, label: "A" },
                { id: 3, x: 200, y: 150, label: "B" },
                { id: 4, x: 300, y: 150, label: "C" },
                { id: 5, x: 400, y: 150, label: "D" },
                { id: 6, x: 50, y: 250, label: "E" },
                { id: 7, x: 150, y: 250, label: "F" },
            ],
            edges: [
                { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 1, to: 4 }, { from: 1, to: 5 },
                { from: 2, to: 6 }, { from: 2, to: 7 }
            ]
        },
        binary: {
            description: "Each node has at most 2 children (left and right). Most common tree type.",
            nodes: [
                { id: 1, x: 250, y: 50, label: "1" },
                { id: 2, x: 150, y: 130, label: "2" },
                { id: 3, x: 350, y: 130, label: "3" },
                { id: 4, x: 100, y: 210, label: "4" },
                { id: 5, x: 200, y: 210, label: "5" },
            ],
            edges: [
                { from: 1, to: 2 }, { from: 1, to: 3 },
                { from: 2, to: 4 }, { from: 2, to: 5 }
            ]
        },
        full: {
            description: "Every node has either 0 or 2 children. No node has only one child.",
            nodes: [
                { id: 1, x: 250, y: 50, label: "1" },
                { id: 2, x: 150, y: 130, label: "2" },
                { id: 3, x: 350, y: 130, label: "3" },
                { id: 4, x: 300, y: 210, label: "4" },
                { id: 5, x: 400, y: 210, label: "5" },
            ],
            edges: [
                { from: 1, to: 2 }, { from: 1, to: 3 },
                { from: 3, to: 4 }, { from: 3, to: 5 }
            ]
        },
        perfect: {
            description: "All internal nodes have exactly 2 children and all leaf nodes are at the same level.",
            nodes: [
                { id: 1, x: 250, y: 50, label: "1" },
                { id: 2, x: 150, y: 130, label: "2" },
                { id: 3, x: 350, y: 130, label: "3" },
                { id: 4, x: 100, y: 210, label: "4" },
                { id: 5, x: 200, y: 210, label: "5" },
                { id: 6, x: 300, y: 210, label: "6" },
                { id: 7, x: 400, y: 210, label: "7" },
            ],
            edges: [
                { from: 1, to: 2 }, { from: 1, to: 3 },
                { from: 2, to: 4 }, { from: 2, to: 5 },
                { from: 3, to: 6 }, { from: 3, to: 7 }
            ]
        },
        complete: {
            description: "All levels are completely filled except possibly the last level, and the last level nodes are as far left as possible.",
            nodes: [
                { id: 1, x: 250, y: 50, label: "1" },
                { id: 2, x: 150, y: 130, label: "2" },
                { id: 3, x: 350, y: 130, label: "3" },
                { id: 4, x: 100, y: 210, label: "4" },
                { id: 5, x: 200, y: 210, label: "5" },
                { id: 6, x: 300, y: 210, label: "6" },
            ],
            edges: [
                { from: 1, to: 2 }, { from: 1, to: 3 },
                { from: 2, to: 4 }, { from: 2, to: 5 },
                { from: 3, to: 6 }
            ]
        },
        skewed: {
            description: "A tree where nodes only have one child, either all left or all right.",
            nodes: [
                { id: 1, x: 250, y: 50, label: "1" },
                { id: 2, x: 200, y: 130, label: "2" },
                { id: 3, x: 150, y: 210, label: "3" },
                { id: 4, x: 100, y: 290, label: "4" },
            ],
            edges: [
                { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }
            ]
        },
        balanced: {
            description: "A tree where the height difference between left and right subtrees of any node is at most 1.",
            nodes: [
                { id: 1, x: 250, y: 50, label: "1" },
                { id: 2, x: 150, y: 130, label: "2" },
                { id: 3, x: 350, y: 130, label: "3" },
                { id: 4, x: 100, y: 210, label: "4" },
                { id: 5, x: 400, y: 210, label: "5" },
            ],
            edges: [
                { from: 1, to: 2 }, { from: 1, to: 3 },
                { from: 2, to: 4 }, { from: 3, to: 5 }
            ]
        }
    }

    const currentData = treeData[activeTab]

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Types of Trees</h1>
                <p className="text-muted-foreground">
                    Classification of trees based on node properties and structural constraints.
                </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-6">
                <TabsList className="grid w-full grid-cols-4 md:grid-cols-7 h-auto">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="binary">Binary</TabsTrigger>
                    <TabsTrigger value="full">Full</TabsTrigger>
                    <TabsTrigger value="perfect">Perfect</TabsTrigger>
                    <TabsTrigger value="complete">Complete</TabsTrigger>
                    <TabsTrigger value="skewed">Skewed</TabsTrigger>
                    <TabsTrigger value="balanced">Balanced</TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} className="space-y-6">
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        <div className="xl:col-span-2 bg-slate-50 dark:bg-slate-900 rounded-lg p-6 flex justify-center min-h-[450px]">
                            <svg width="500" height="350" className="overflow-visible mt-10">
                                {currentData.edges.map((edge, idx) => {
                                    const fromNode = currentData.nodes.find(n => n.id === edge.from)!
                                    const toNode = currentData.nodes.find(n => n.id === edge.to)!
                                    return (
                                        <motion.line
                                            key={`${activeTab}-edge-${idx}`}
                                            x1={fromNode.x}
                                            y1={fromNode.y}
                                            x2={toNode.x}
                                            y2={toNode.y}
                                            stroke="#94a3b8"
                                            strokeWidth="2"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    )
                                })}

                                {currentData.nodes.map((node) => (
                                    <g key={`${activeTab}-node-${node.id}`}>
                                        <motion.circle
                                            cx={node.x}
                                            cy={node.y}
                                            r="18"
                                            fill="hsl(var(--background))"
                                            stroke="hsl(var(--primary))"
                                            strokeWidth="2"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            whileHover={{ scale: 1.1 }}
                                        />
                                        <text
                                            x={node.x}
                                            y={node.y}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            fill="hsl(var(--foreground))"
                                            className="text-sm font-bold select-none"
                                        >
                                            {node.label}
                                        </text>
                                    </g>
                                ))}
                            </svg>
                        </div>
                        <div className="xl:col-span-1">
                            <Card className="h-full">
                                <CardHeader>
                                    <CardTitle className="text-xl capitalize">{activeTab} Tree</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-base text-muted-foreground leading-relaxed">
                                        {currentData.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}


export default TreeTypes
