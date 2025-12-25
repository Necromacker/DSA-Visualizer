"use client"

import { useState } from "react"
import { useSymbolTable } from "@/hooks/use-symbol-table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, Trash2, AlertCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function SymbolTableVisualizer() {
    const { state, insert, lookup, clear, isMounted } = useSymbolTable()
    const [name, setName] = useState("")
    const [type, setType] = useState("int")
    const [lookupName, setLookupName] = useState("")

    if (!isMounted) return null

    const handleInsert = (e: React.FormEvent) => {
        e.preventDefault()
        if (name) {
            insert(name, type)
            setName("")
        }
    }

    const handleLookup = (e: React.FormEvent) => {
        e.preventDefault()
        if (lookupName) {
            lookup(lookupName)
        }
    }

    return (
        <div className="container mx-auto pb-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Symbol Table Visualizer</h1>
                <p className="text-muted-foreground">Manage identifiers in a flat symbol table.</p>
            </div>

            <Tabs defaultValue="visualizer" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    <TabsTrigger value="info">Info</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6 mt-0">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-6">
                        {/* Declaration (Left) */}
                        <div className="lg:col-span-4 h-full">
                            <Card className="h-full flex flex-col">
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Declaration</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6 flex-1">
                                    <form onSubmit={handleInsert} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="var-name">Identifier Name</Label>
                                            <Input
                                                id="var-name"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="e.g. counter"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="var-type">Type</Label>
                                            <Select value={type} onValueChange={setType}>
                                                <SelectTrigger id="var-type">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="int">Integer</SelectItem>
                                                    <SelectItem value="float">Float</SelectItem>
                                                    <SelectItem value="string">String</SelectItem>
                                                    <SelectItem value="bool">Boolean</SelectItem>
                                                    <SelectItem value="void">Void</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <Button type="submit" className="w-full" disabled={!name}>
                                            <Plus className="h-4 w-4 mr-2" /> Declare Variable
                                        </Button>
                                    </form>

                                    <div className="pt-6 border-t space-y-4">
                                        <Label htmlFor="lookup">Search Identifier</Label>
                                        <form onSubmit={handleLookup} className="flex gap-2">
                                            <Input
                                                id="lookup"
                                                value={lookupName}
                                                onChange={(e) => setLookupName(e.target.value)}
                                                placeholder="Search..."
                                            />
                                            <Button type="submit" variant="secondary" disabled={!lookupName}>
                                                <Search className="h-4 w-4" />
                                            </Button>
                                        </form>
                                    </div>

                                    <div className="pt-6 border-t mt-auto">
                                        <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10 border-destructive/20" onClick={clear}>
                                            <Trash2 className="h-4 w-4 mr-2" /> Clear Table
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Table View & Status (Right) */}
                        <div className="lg:col-span-8 flex flex-col gap-6">
                            <Card className="flex-1 overflow-hidden flex flex-col min-h-[300px]">
                                <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/10">
                                    <CardTitle className="text-lg">Symbol Table</CardTitle>
                                    <Badge variant="secondary" className="px-3">
                                        {state.entries.length} Entries
                                    </Badge>
                                </CardHeader>
                                <CardContent className="p-0 flex-1 overflow-auto max-h-[350px]">
                                    <Table>
                                        <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
                                            <TableRow>
                                                <TableHead>Identifier</TableHead>
                                                <TableHead>Type</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            <AnimatePresence mode="popLayout">
                                                {state.entries.length === 0 ? (
                                                    <TableRow>
                                                        <TableCell colSpan={3} className="h-32 text-center text-muted-foreground italic">
                                                            No identifiers declared yet.
                                                        </TableCell>
                                                    </TableRow>
                                                ) : (
                                                    state.entries.map((entry) => (
                                                        <motion.tr
                                                            key={entry.id}
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{
                                                                opacity: 1,
                                                                y: 0,
                                                                backgroundColor: state.highlightedId === entry.id ? "hsl(var(--primary)/0.15)" : "transparent"
                                                            }}
                                                            exit={{ opacity: 0, x: -20 }}
                                                            className={cn(
                                                                "transition-colors",
                                                                state.highlightedId === entry.id && "bg-primary/10"
                                                            )}
                                                        >
                                                            <TableCell className="font-bold">{entry.name}</TableCell>
                                                            <TableCell>
                                                                <Badge variant="outline" className="font-normal capitalize border-primary/20">
                                                                    {entry.type}
                                                                </Badge>
                                                            </TableCell>
                                                            <TableCell className="text-right text-muted-foreground text-xs font-mono">
                                                                {entry.id}
                                                            </TableCell>
                                                        </motion.tr>
                                                    ))
                                                )}
                                            </AnimatePresence>
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>

                            {/* Status & Logs */}
                            <Card className="overflow-hidden flex flex-col min-h-[150px]">
                                <CardHeader className="py-3 bg-muted/10 border-b">
                                    <CardTitle className="text-sm font-medium">Compiler Status</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 flex flex-col gap-3">
                                    {state.error && (
                                        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-lg text-sm flex items-start gap-2 animate-in fade-in slide-in-from-top-1">
                                            <AlertCircle className="h-4 w-4 mt-0.5" />
                                            <span>{state.error}</span>
                                        </div>
                                    )}
                                    <div className="bg-muted/30 rounded-lg p-3 font-mono text-xs h-[100px] overflow-y-auto space-y-1">
                                        {state.logs.map((log, i) => (
                                            <div key={i} className={cn(
                                                "border-l-2 pl-2 py-0.5",
                                                log.startsWith("Error") ? "border-destructive text-destructive" : "border-primary/50 text-muted-foreground"
                                            )}>
                                                {log}
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none mt-6">
                        <h3 className="text-xl font-bold font-bold">What is a Symbol Table?</h3>
                        <p>
                            A <span className="font-bold">Symbol Table</span> is a data structure used by a compiler or interpreter to keep track of identifiers (variables, functions, classes, etc.) used in the source code.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10 text-slate-300">
                                <h4 className="font-bold text-primary mb-2">Key Responsibilities</h4>
                                <ul className="list-disc pl-4 space-y-2 text-sm">
                                    <li><span className="font-bold">Storage:</span> Saving attributes like name and type.</li>
                                    <li><span className="font-bold">Error Detection:</span> Catching undeclared variables or duplicates.</li>
                                </ul>
                            </div>
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10 text-slate-300">
                                <h4 className="font-bold text-primary mb-2">Attributes</h4>
                                <p className="text-sm">
                                    Each entry in the symbol table stores essential metadata about an identifier, enabling the compiler to manage memory and perform type checking during analysis.
                                </p>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
