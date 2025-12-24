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
import { Plus, Search, LogIn, LogOut, Trash2, AlertCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function SymbolTableVisualizer() {
    const { state, insert, lookup, enterScope, exitScope, clear } = useSymbolTable()
    const [name, setName] = useState("")
    const [type, setType] = useState("int")
    const [scopeName, setScopeName] = useState("")
    const [lookupName, setLookupName] = useState("")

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

    const handleEnterScope = () => {
        if (scopeName) {
            enterScope(scopeName)
            setScopeName("")
        }
    }

    return (
        <div className="container mx-auto pb-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Symbol Table Visualizer</h1>
                <p className="text-muted-foreground">Manage identifiers and scopes as a compiler would.</p>
            </div>

            <Tabs defaultValue="visualizer" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    <TabsTrigger value="info">Information</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        {/* Controls */}
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Declaration</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <form onSubmit={handleInsert} className="space-y-3">
                                        <div className="space-y-1">
                                            <Label htmlFor="var-name">Identifier Name</Label>
                                            <Input
                                                id="var-name"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="e.g. counter"
                                            />
                                        </div>
                                        <div className="space-y-1">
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

                                    <div className="pt-4 border-t space-y-3">
                                        <Label>Scope Management</Label>
                                        <div className="flex gap-2">
                                            <Input
                                                value={scopeName}
                                                onChange={(e) => setScopeName(e.target.value)}
                                                placeholder="Scope name"
                                            />
                                            <Button variant="secondary" onClick={handleEnterScope} disabled={!scopeName}>
                                                <LogIn className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <Button variant="outline" className="w-full" onClick={exitScope}>
                                            <LogOut className="h-4 w-4 mr-2" /> Exit Current Scope
                                        </Button>
                                    </div>

                                    <div className="pt-4 border-t space-y-3">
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

                                    <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10 border-destructive/20" onClick={clear}>
                                        <Trash2 className="h-4 w-4 mr-2" /> Clear Table
                                    </Button>
                                </CardContent>
                            </Card>

                            {/* Status & Logs */}
                            <Card className="flex-1 overflow-hidden flex flex-col">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium">Compiler Status</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1 flex flex-col gap-3 min-h-[200px]">
                                    {state.error && (
                                        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-lg text-sm flex items-start gap-2 animate-in fade-in slide-in-from-top-1">
                                            <AlertCircle className="h-4 w-4 mt-0.5" />
                                            <span>{state.error}</span>
                                        </div>
                                    )}
                                    <div className="flex-1 bg-muted/30 rounded-lg p-3 font-mono text-xs overflow-y-auto space-y-1">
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

                        {/* Table View */}
                        <div className="lg:col-span-8">
                            <Card className="h-full flex flex-col">
                                <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/10">
                                    <div>
                                        <CardTitle>Symbol Table</CardTitle>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Current Depth: <span className="font-bold text-primary">{state.scopeLevel}</span> |
                                            Active Scope: <Badge variant="outline" className="ml-1 capitalize">{state.currentScope}</Badge>
                                        </p>
                                    </div>
                                    <Badge variant="secondary" className="px-3">
                                        {state.entries.length} Entries
                                    </Badge>
                                </CardHeader>
                                <CardContent className="p-0 flex-1 overflow-auto">
                                    <Table>
                                        <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
                                            <TableRow>
                                                <TableHead className="w-[100px]">Level</TableHead>
                                                <TableHead>Identifier</TableHead>
                                                <TableHead>Type</TableHead>
                                                <TableHead>Scope</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            <AnimatePresence mode="popLayout">
                                                {state.entries.length === 0 ? (
                                                    <TableRow>
                                                        <TableCell colSpan={4} className="h-32 text-center text-muted-foreground italic">
                                                            Symbol table is empty. Declare a variable to populate.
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
                                                            <TableCell className="font-mono">{entry.level}</TableCell>
                                                            <TableCell className="font-bold">{entry.name}</TableCell>
                                                            <TableCell>
                                                                <Badge variant="outline" className="font-normal capitalize border-primary/20">
                                                                    {entry.type}
                                                                </Badge>
                                                            </TableCell>
                                                            <TableCell>
                                                                <div className="flex items-center gap-2">
                                                                    <div className={cn(
                                                                        "h-2 w-2 rounded-full",
                                                                        entry.level === 0 ? "bg-blue-500" : "bg-orange-500"
                                                                    )} />
                                                                    <span className="capitalize">{entry.scope}</span>
                                                                </div>
                                                            </TableCell>
                                                        </motion.tr>
                                                    ))
                                                )}
                                            </AnimatePresence>
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none">
                        <h3 className="text-xl font-bold">What is a Symbol Table?</h3>
                        <p>
                            A **Symbol Table** is a data structure used by a compiler or interpreter to keep track of identifiers (variables, functions, classes, etc.) used in the source code.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Key Responsibilities</h4>
                                <ul className="list-disc pl-4 space-y-2 text-sm">
                                    <li>**Storage:** Saving attributes like name, type, and scope.</li>
                                    <li>**Scope Tracking:** Managing visibility (Global vs Local).</li>
                                    <li>**Error Detection:** Catching undeclared variables or duplicates.</li>
                                </ul>
                            </div>
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Scope Management</h4>
                                <p className="text-sm">
                                    Compilers use a stack-like structure or linked tables to handle nested scopes. When entering a block (like a function or an `if` statement), a new scope is pushed. When exiting, it is popped, making those local variables inaccessible.
                                </p>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
