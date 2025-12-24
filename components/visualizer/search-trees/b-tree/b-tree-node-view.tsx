"use client"

import { Handle, Position } from "reactflow"
import { cn } from "@/lib/utils"

export default function BTreeNodeView({ data }: { data: { keys: number[], isLeaf: boolean } }) {
    return (
        <div className="relative">
            <Handle type="target" position={Position.Top} className="opacity-0" />

            <div className="flex border-2 border-primary rounded overflow-hidden shadow-md bg-background">
                {data.keys.map((key, i) => (
                    <div
                        key={i}
                        className={cn(
                            "px-4 py-2 font-bold text-lg min-w-[3rem] text-center",
                            i < data.keys.length - 1 && "border-r border-primary/30"
                        )}
                    >
                        {key}
                    </div>
                ))}
            </div>

            <div className="flex justify-around absolute -bottom-1 left-0 right-0 pointer-events-none">
                {/* Handles for children - ReactFlow might need individual handles but for single source its simpler */}
                <Handle type="source" position={Position.Bottom} className="opacity-0" />
            </div>
        </div>
    )
}
