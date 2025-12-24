"use client"

import { Handle, Position } from "reactflow"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

export default function BPlusNodeView({ data }: { data: { keys: number[], isLeaf: boolean, hasNext?: boolean } }) {
    return (
        <div className="relative group">
            <Handle type="target" position={Position.Top} className="opacity-0" />

            <div className={cn(
                "flex border-2 rounded overflow-hidden shadow-md",
                data.isLeaf
                    ? "border-emerald-500 bg-emerald-500/5"
                    : "border-primary bg-background"
            )}>
                {data.keys.map((key, i) => (
                    <div
                        key={i}
                        className={cn(
                            "px-4 py-2 font-bold text-lg min-w-[3rem] text-center",
                            i < data.keys.length - 1 && (data.isLeaf ? "border-r border-emerald-500/30" : "border-r border-primary/30")
                        )}
                    >
                        {key}
                    </div>
                ))}
            </div>

            {data.isLeaf && data.hasNext && (
                <div className="absolute top-1/2 -right-12 -translate-y-1/2 flex items-center gap-1 text-emerald-500 animate-pulse">
                    <ArrowRight className="h-6 w-6" />
                </div>
            )}

            {!data.isLeaf && <Handle type="source" position={Position.Bottom} className="opacity-0" />}
            {data.isLeaf && <Handle type="source" position={Position.Right} className="opacity-0 invisible" id="leaf-next" />}
        </div>
    )
}
