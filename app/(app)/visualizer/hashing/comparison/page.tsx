"use client"

import { useState } from "react"
import { HashTable } from "@/components/visualizer/hashing/hashing-table"
import { HashingControls } from "@/components/visualizer/hashing/hashing-controls"
import { useHashing, HashFunctionType } from "@/hooks/use-hashing"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ComparisonPage() {
    const leftHashing = useHashing(10)
    const rightHashing = useHashing(10)

    const handleInsert = (key: number, fn: HashFunctionType) => {
        leftHashing.insert(key, fn, 'linear')
        rightHashing.insert(key, fn, 'chaining')
    }

    const handleClear = () => {
        leftHashing.clear()
        rightHashing.clear()
    }

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Open vs Closed Hashing</h1>
                <p className="text-muted-foreground">Compare Linear Probing (Closed) with Chaining (Open) side-by-side.</p>
            </div>

            <div className="mb-8">
                <HashingControls
                    onInsert={handleInsert}
                    onClear={handleClear}
                    showResolution={false}
                    clearButtonVariant="destructive_light"
                    compactLayout={true}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Side: Closed Hashing */}
                <Card className="border-2 border-primary/20">
                    <CardHeader className="bg-primary/5">
                        <CardTitle>Closed Hashing (Linear Probing)</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <HashTable
                            table={leftHashing.state.table}
                            lastIndex={leftHashing.state.lastIndex}
                            collision={leftHashing.state.collision}
                        />
                    </CardContent>
                </Card>

                {/* Right Side: Open Hashing */}
                <Card className="border-2 border-primary/20">
                    <CardHeader className="bg-primary/5">
                        <CardTitle>Open Hashing (Chaining)</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <HashTable
                            table={rightHashing.state.table}
                            lastIndex={rightHashing.state.lastIndex}
                            collision={rightHashing.state.collision}
                            isChaining={true}
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
