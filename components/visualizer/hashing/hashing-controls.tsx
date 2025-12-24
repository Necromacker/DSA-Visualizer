"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HashFunctionType, CollisionResolutionType } from "@/hooks/use-hashing"
import { Play, RotateCcw, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface HashingControlsProps {
    onInsert: (key: number, fn: HashFunctionType, res: CollisionResolutionType) => void
    onClear: () => void
    isAnimating?: boolean
    availableFunctions?: HashFunctionType[]
    availableResolutions?: CollisionResolutionType[]
    showInput?: boolean
    showResolution?: boolean
    showFunctions?: boolean
    clearButtonVariant?: "outline" | "destructive_light"
    customButtons?: { label: string, onClick: () => void }[]
    compactLayout?: boolean
}

export function HashingControls({
    onInsert,
    onClear,
    isAnimating,
    availableFunctions = ['division', 'multiplication', 'mid-square', 'folding', 'extraction', 'universal'],
    availableResolutions = ['linear', 'quadratic', 'double', 'chaining'],
    showInput = true,
    showResolution = true,
    showFunctions = true,
    clearButtonVariant = "outline",
    customButtons,
    compactLayout = false
}: HashingControlsProps) {
    const [key, setKey] = useState("")
    const [fnType, setFnType] = useState<HashFunctionType>(availableFunctions[0] || 'division')
    const [resType, setResType] = useState<CollisionResolutionType>(availableResolutions[0] || 'linear')

    const handleInsert = (e: React.FormEvent) => {
        e.preventDefault()
        const val = parseInt(key)
        if (!isNaN(val)) {
            onInsert(val, fnType, resType)
            setKey("")
        }
    }

    return (
        <div className="space-y-6 bg-card p-6 rounded-xl border">
            {showInput && (
                <form onSubmit={handleInsert} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="key">Enter Key</Label>
                        <div className="flex gap-2">
                            <Input
                                id="key"
                                type="number"
                                placeholder="e.g. 42"
                                value={key}
                                onChange={(e) => setKey(e.target.value)}
                                disabled={isAnimating}
                            />
                            <Button type="submit" disabled={isAnimating || !key}>
                                <Plus className="h-4 w-4 mr-2" />
                                Insert
                            </Button>
                        </div>
                    </div>
                </form>
            )}

            {showResolution && (
                <div className="space-y-2">
                    <Label>Collision Resolution</Label>
                    <Select value={resType} onValueChange={(v) => setResType(v as CollisionResolutionType)}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {availableResolutions.map(res => (
                                <SelectItem key={res} value={res} className="capitalize">
                                    {res}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            )}

            {customButtons && customButtons.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                    {customButtons.map((btn, i) => (
                        <Button key={i} variant="secondary" onClick={btn.onClick} disabled={isAnimating}>
                            {btn.label}
                        </Button>
                    ))}
                </div>
            )}

            <div className="pt-4 border-t">
                <Button
                    variant={clearButtonVariant === "destructive_light" ? "secondary" : "outline"}
                    className={cn(
                        "w-full",
                        clearButtonVariant === "destructive_light" && "bg-destructive/10 text-destructive hover:bg-destructive/20 border-destructive/20"
                    )}
                    onClick={onClear}
                    disabled={isAnimating}
                >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Clear Table
                </Button>
            </div>
        </div>
    )
}
