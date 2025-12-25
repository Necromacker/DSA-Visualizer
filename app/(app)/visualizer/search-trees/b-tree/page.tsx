"use client"

import { useState, useEffect } from "react"
import { useBTree } from "@/hooks/use-b-tree"
import { BTreeDisplay } from "@/components/visualizer/search-trees/b-tree/b-tree-display"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, RotateCcw } from "lucide-react"

export default function BTreePage() {
    const [order, setOrder] = useState(3)
    const { tree, insert, clear, isAnimating, logs } = useBTree(order)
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
                <h1 className="text-3xl font-bold tracking-tight">B-Tree Visualizer</h1>
                <p className="text-muted-foreground">Multi-way balanced search trees used in disk-based storage.</p>
            </div>

            <Tabs defaultValue="visualizer" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    <TabsTrigger value="info">Info</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">B-Tree Settings</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-1">
                                        <Label>Tree Order (m)</Label>
                                        <Select value={order.toString()} onValueChange={(v) => { setOrder(parseInt(v)); clear(); }}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="3">3 (2-3 Tree)</SelectItem>
                                                <SelectItem value="4">4 (2-3-4 Tree)</SelectItem>
                                                <SelectItem value="5">5</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <form onSubmit={handleInsert} className="space-y-1 pt-4 border-t">
                                        <Label htmlFor="bt-val">Insert Key</Label>
                                        <div className="flex gap-2">
                                            <Input
                                                id="bt-val"
                                                type="number"
                                                value={val}
                                                onChange={(e) => setVal(e.target.value)}
                                                placeholder="Key..."
                                                disabled={isAnimating}
                                            />
                                            <Button type="submit" disabled={isAnimating || !val}>
                                                <Plus className="h-4 w-4 mr-2" /> Insert
                                            </Button>
                                        </div>
                                    </form>

                                    <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10 border-destructive/20 mt-4" onClick={clear}>
                                        <RotateCcw className="h-4 w-4 mr-2" /> Clear Tree
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card className="flex-1 overflow-hidden flex flex-col">
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Operation Log</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1 bg-muted/30 m-6 rounded-lg p-3 font-mono text-xs overflow-y-auto space-y-1">
                                    {logs.map((log, i) => (
                                        <div key={i} className="border-l-2 border-primary/50 pl-2 py-0.5 text-muted-foreground italic">
                                            {log}
                                        </div>
                                    ))}
                                    {logs.length === 0 && <span className="text-muted-foreground">Waiting for operations...</span>}
                                </CardContent>
                            </Card>
                        </div>

                        <div className="lg:col-span-8">
                            <BTreeDisplay tree={tree} />
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none mt-6">
                        <h3 className="text-xl font-bold font-bold font-bold">What is a B-Tree?</h3>
                        <p>
                            A <span className="font-bold">B-Tree</span> is a self-balancing tree data structure that maintains sorted data and allows searches, sequential access, insertions, and deletions in logarithmic time. It is optimized for systems that read and write large blocks of data, such as databases and file systems.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Properties</h4>
                                <ul className="space-y-2 text-sm">
                                    <li>Every node has at most <span className="font-bold">m</span> children.</li>
                                    <li>Every non-leaf node (except root) has at least <span className="font-bold">⌈m/2⌉</span> children.</li>
                                    <li>The root has at least two children if it is not a leaf node.</li>
                                    <li>All leaves appear in the same level.</li>
                                </ul>
                            </div>
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Overflow Management</h4>
                                <p className="text-sm text-slate-300">
                                    When a node reaches <span className="font-bold">m-1</span> keys, it is considered full. Upon the next insertion, it splits into two nodes, and the middle key is promoted to the parent node.
                                </p>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
