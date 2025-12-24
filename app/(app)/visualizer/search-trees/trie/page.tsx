"use client"

import { useState } from "react"
import { useTrie } from "@/hooks/use-trie"
import { TrieDisplay } from "@/components/visualizer/search-trees/trie/trie-display"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, Trash2, Keyboard } from "lucide-react"

export default function TriePage() {
    const { root, insert, search, clear, highlightedPath, isAnimating } = useTrie()
    const [word, setWord] = useState("")
    const [searchStatus, setSearchStatus] = useState<string | null>(null)

    const handleInsert = async (e: React.FormEvent) => {
        e.preventDefault()
        if (word) {
            setSearchStatus(null)
            await insert(word)
            setWord("")
        }
    }

    const handleSearch = async () => {
        if (word) {
            const found = await search(word)
            setSearchStatus(found ? `"${word}" found!` : `"${word}" NOT found.`)
        }
    }

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Trie Tree Visualizer</h1>
                <p className="text-muted-foreground">Efficiently store and search words in a prefix tree.</p>
            </div>

            <Tabs defaultValue="visualizer" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
                    <TabsTrigger value="info">Information</TabsTrigger>
                </TabsList>

                <TabsContent value="visualizer" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Dictionary Controls</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="trie-word">Entry Word</Label>
                                        <div className="relative">
                                            <Input
                                                id="trie-word"
                                                value={word}
                                                onChange={(e) => setWord(e.target.value.replace(/[^a-zA-Z]/g, ""))}
                                                placeholder="Type a word..."
                                                disabled={isAnimating}
                                                className="pr-10"
                                            />
                                            <Keyboard className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground opacity-50" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        <Button onClick={handleInsert} disabled={isAnimating || !word}>
                                            <Plus className="h-4 w-4 mr-2" /> Insert
                                        </Button>
                                        <Button variant="secondary" onClick={handleSearch} disabled={isAnimating || !word}>
                                            <Search className="h-4 w-4 mr-2" /> Search
                                        </Button>
                                    </div>

                                    {searchStatus && (
                                        <div className="p-3 rounded-lg text-sm font-medium bg-primary/10 text-primary animate-in fade-in zoom-in-95 text-center">
                                            {searchStatus}
                                        </div>
                                    )}

                                    <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10 border-destructive/20 mt-4" onClick={clear} disabled={isAnimating}>
                                        <Trash2 className="h-4 w-4 mr-2" /> Clear Trie
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card className="flex-1">
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Visualization Legend</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-3 w-3 rounded-full bg-muted border border-muted-foreground/30" />
                                        <span>Root Node</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-3 w-3 rounded-full bg-background border-primary/30" />
                                        <span>Empty Node</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-3 w-3 rounded-full bg-secondary border-primary/50" />
                                        <span>Word Terminal</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="h-3 w-3 rounded-full bg-primary" />
                                        <span>Active Traversal</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="lg:col-span-8">
                            <TrieDisplay root={root} highlightedPath={highlightedPath} />
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="info">
                    <div className="bg-card border rounded-xl p-8 prose prose-invert max-w-none">
                        <h3 className="text-xl font-bold">What is a Trie?</h3>
                        <p>
                            A **Trie** (derived from "retrieval") is a special type of tree used to store associative data structures. A trie is most commonly used to store strings, where each node represents a single character.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Efficiency</h4>
                                <p className="text-sm">
                                    Search complexity in a trie is **O(L)** where L is the length of the word being searched. This is independent of the number of words stored in the tree!
                                </p>
                            </div>
                            <div className="bg-muted/50 p-6 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Prefix Matching</h4>
                                <p className="text-sm">
                                    Tries are ideal for features like **autocomplete** or **spell checking** because they naturally group words with common prefixes.
                                </p>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
