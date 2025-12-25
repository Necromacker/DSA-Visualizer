"use client"

import { useState, useEffect } from "react"
import { useBPlusTree } from "@/hooks/use-b-plus-tree"
import { BPlusTreeDisplay } from "@/components/visualizer/search-trees/b-plus-tree/b-plus-tree-display"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, RotateCcw, Link as LinkIcon } from "lucide-react"

export default function BPlusTreePage() {
    const [order, setOrder] = useState(3)
    const { tree, insert, clear, isAnimating, logs } = useBPlusTree(order)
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
                <h1 className="text-3xl font-bold tracking-tight">B+ Tree Visualizer</h1>
                <p className="text-muted-foreground">Indexed sequential access structure optimized for database indexing.</p>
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
                                    <CardTitle className="text-sm font-medium">Tree Configuration</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-1">
                                        <Label>Node Capacity (m)</Label>
                                        <Select value={order.toString()} onValueChange={(v) => { setOrder(parseInt(v)); clear(); }}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="3">3</SelectItem>
                                                <SelectItem value="4">4</SelectItem>
                                                <SelectItem value="5">5</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <form onSubmit={handleInsert} className="space-y-1 pt-4 border-t">
                                        <Label htmlFor="bp-val">Insert Key</Label>
                                        <div className="flex gap-2">
                                            <Input
                                                id="bp-val"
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

                            <Card className="flex-1 overflow-hidden flex flex-col border-emerald-500/20">
                                <CardHeader className="bg-emerald-500/5">
                                    <CardTitle className="text-sm font-medium flex items-center gap-2 text-emerald-500">
                                        <LinkIcon className="h-4 w-4" /> Sequential Index Log
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1 bg-muted/30 m-6 rounded-lg p-3 font-mono text-xs overflow-y-auto space-y-1">
                                    {logs.map((log, i) => (
                                        <div key={i} className="border-l-2 border-emerald-500/50 pl-2 py-0.5 text-muted-foreground italic">
                                            {log}
                                        </div>
                                    ))}
                                    {logs.length === 0 && <span className="text-muted-foreground">Waiting for insertions...</span>}
                                </CardContent>
                            </Card>
                        </div>

                        <div className="lg:col-span-8">
                            <BPlusTreeDisplay tree={tree} />
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none mt-6">
                        <h3 className="text-xl font-bold font-bold font-bold">B-Tree vs B+ Tree</h3>
                        <p>
                            While similar to B-Trees, <span className="font-bold">B+ Trees</span> have two critical differences:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Internal Nodes</h4>
                                <p className="text-sm">
                                    In a B+ Tree, internal nodes <span className="font-bold">do not store data</span>. They only store keys that act as "routers" to direct the search to the correct leaf node.
                                </p>
                            </div>
                            <div className="bg-muted/50 p-6 rounded-xl border border-emerald-500/20">
                                <h4 className="font-bold text-emerald-500 mb-2">Leaf Node Linking</h4>
                                <p className="text-sm">
                                    All actual data records are stored in the leaf nodes. These leaves are linked together in a <span className="font-bold">linked list</span>, allowing for extremely fast range queries and sequential scans.
                                </p>
                            </div>
                        </div>
                        <h4 className="font-bold">Why B+ Trees?</h4>
                        <p className="text-sm">
                            Most relational databases (like MySQL and PostgreSQL) use B+ Trees for indexing because they provide a constant time for search while maintaining an efficient way to traverse records in order.
                        </p>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
