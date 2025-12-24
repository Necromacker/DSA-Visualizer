"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"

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

const GraphRepresentations = () => {
    const [nodes] = useState<Node[]>([
        { id: 0, label: "0", x: 100, y: 100 },
        { id: 1, label: "1", x: 250, y: 100 },
        { id: 2, label: "2", x: 100, y: 250 },
        { id: 3, label: "3", x: 250, y: 250 },
    ])
    const [edges, setEdges] = useState<Edge[]>([
        { from: 0, to: 1 },
        { from: 0, to: 2 },
        { from: 1, to: 2 },
        { from: 2, to: 3 },
    ])

    const addEdge = (from: number, to: number) => {
        if (!edges.some(e => (e.from === from && e.to === to) || (e.from === to && e.to === from))) {
            setEdges([...edges, { from, to }])
        }
    }

    const removeEdge = (from: number, to: number) => {
        setEdges(edges.filter(e => !((e.from === from && e.to === to) || (e.from === to && e.to === from))))
    }

    // Matrix calculation
    const matrix = Array(nodes.length).fill(0).map(() => Array(nodes.length).fill(0))
    edges.forEach(edge => {
        matrix[edge.from][edge.to] = 1
        matrix[edge.to][edge.from] = 1
    })

    // List calculation
    const adjList = Array(nodes.length).fill(0).map(() => [] as number[])
    edges.forEach(edge => {
        adjList[edge.from].push(edge.to)
        adjList[edge.to].push(edge.from)
    })

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Graph Representations</h1>
                <p className="text-muted-foreground">
                    Visualizing how graphs are stored in memory using Adjacency Matrices and Adjacency Lists.
                </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {/* Left: Graph Diagram */}
                <Card className="h-fit">
                    <CardHeader>
                        <CardTitle>Visualization</CardTitle>
                        <CardDescription>A simple undirected graph</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-center bg-slate-50 dark:bg-slate-900 rounded-lg p-6">
                        <svg width="350" height="350" className="overflow-visible">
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
                                    />
                                )
                            })}
                            {nodes.map(node => (
                                <g key={node.id}>
                                    <circle
                                        cx={node.x}
                                        cy={node.y}
                                        r="18"
                                        fill="hsl(var(--background))"
                                        stroke="hsl(var(--primary))"
                                        strokeWidth="2"
                                    />
                                    <text
                                        x={node.x}
                                        y={node.y}
                                        textAnchor="middle"
                                        dominantBaseline="middle"
                                        className="text-sm font-bold fill-[hsl(var(--foreground))]"
                                    >
                                        {node.label}
                                    </text>
                                </g>
                            ))}
                        </svg>
                    </CardContent>
                    <CardHeader>
                        <CardTitle className="text-base">Modify Edges</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-2">
                        {[
                            [0, 3], [1, 3]
                        ].map(([f, t]) => {
                            const exists = edges.some(e => (e.from === f && e.to === t) || (e.from === t && e.to === f))
                            return (
                                <Button
                                    key={`${f}-${t}`}
                                    variant={exists ? "destructive" : "outline"}
                                    size="sm"
                                    onClick={() => exists ? removeEdge(f, t) : addEdge(f, t)}
                                    className="gap-2"
                                >
                                    {exists ? <Trash2 className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                                    Edge {f}-{t}
                                </Button>
                            )
                        })}
                    </CardContent>
                </Card>

                {/* Right: Representations */}
                <Tabs defaultValue="matrix" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="matrix">Adjacency Matrix</TabsTrigger>
                        <TabsTrigger value="list">Adjacency List</TabsTrigger>
                    </TabsList>

                    <TabsContent value="matrix" className="mt-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Matrix Representation</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b">
                                                <th className="w-[50px] p-2"></th>
                                                {nodes.map(n => <th key={n.id} className="p-2 text-center text-sm font-medium text-muted-foreground">{n.label}</th>)}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {matrix.map((row, i) => (
                                                <tr key={i} className="border-b last:border-0">
                                                    <td className="p-2 font-bold text-sm">{i}</td>
                                                    {row.map((val, j) => (
                                                        <td key={j} className={`p-2 text-center text-sm transition-colors duration-500 ${val === 1 ? 'bg-emerald-100 dark:bg-emerald-950/40 font-bold text-emerald-600' : 'text-muted-foreground'}`}>
                                                            {val}
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="list" className="mt-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">List Representation</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {adjList.map((neighbors, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center font-bold">
                                            {i}
                                        </div>
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className="text-muted-foreground">→</span>
                                            {neighbors.length > 0 ? (
                                                neighbors.map((n, idx) => (
                                                    <React.Fragment key={idx}>
                                                        <div className="px-3 py-1 bg-secondary rounded-md text-sm font-medium">
                                                            {n}
                                                        </div>
                                                        {idx < neighbors.length - 1 && <span className="text-muted-foreground mr-1">,</span>}
                                                    </React.Fragment>
                                                ))
                                            ) : (
                                                <span className="text-xs italic text-muted-foreground">null</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}

export default GraphRepresentations
