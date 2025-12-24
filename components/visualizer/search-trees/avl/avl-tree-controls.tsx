"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Trash2, RotateCcw } from "lucide-react"

interface AVLTreeControlsProps {
    onInsert: (value: number) => void
    onClear: () => void
    isAnimating: boolean
}

export function AVLTreeControls({ onInsert, onClear, isAnimating }: AVLTreeControlsProps) {
    const [inputValue, setInputValue] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const val = parseInt(inputValue)
        if (!isNaN(val)) {
            onInsert(val)
            setInputValue("")
        }
    }

    const handleClear = () => {
        onClear()
    }

    return (
        <div className="bg-card border rounded-xl p-6 space-y-6 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="node-value">Node Value</Label>
                    <div className="flex gap-2">
                        <Input
                            id="node-value"
                            type="number"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="e.g. 50"
                            disabled={isAnimating}
                        />
                        <Button type="submit" disabled={isAnimating || !inputValue}>
                            <Plus className="h-4 w-4 mr-2" />
                            Insert
                        </Button>
                    </div>
                </div>
            </form>

            <div className="pt-4 border-t flex flex-col gap-3">
                <Button
                    variant="outline"
                    className="w-full text-destructive hover:bg-destructive/10 border-destructive/20"
                    onClick={handleClear}
                    disabled={isAnimating}
                >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset Tree
                </Button>
            </div>
        </div>
    )
}
