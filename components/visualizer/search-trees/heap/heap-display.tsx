"use client"

import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    useNodesState,
    useEdgesState,
    ReactFlowInstance,
} from 'reactflow'
import 'reactflow/dist/style.css'
import AVLTreeNode from '../avl/avl-tree-node'
import { useEffect, useCallback, useState } from 'react'

interface HeapDisplayProps {
    heap: number[]
    highlightedIndices: number[]
}

const nodeTypes = {
    avlNode: AVLTreeNode,
}

export function HeapDisplay({ heap, highlightedIndices }: HeapDisplayProps) {
    const [nodes, setNodes, onNodesChange] = useNodesState([])
    const [edges, setEdges, onEdgesChange] = useEdgesState([])
    const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null)

    const onInit = useCallback((flowInstance: ReactFlowInstance) => {
        setReactFlowInstance(flowInstance)
    }, [])

    const fitView = useCallback(() => {
        if (reactFlowInstance) {
            setTimeout(() => {
                reactFlowInstance.fitView({ padding: 0.2, duration: 400 })
            }, 50)
        }
    }, [reactFlowInstance])

    useEffect(() => {
        const newNodes: Node[] = []
        const newEdges: Edge[] = []

        const processNode = (idx: number, x: number = 0, y: number = 0, level: number = 0) => {
            if (idx >= heap.length) return

            const baseSpacing = 80
            const spacing = Math.pow(1.8, Math.max(0, 4 - level)) * baseSpacing
            const verticalSpacing = 100

            newNodes.push({
                id: `heap-${idx}`,
                type: 'avlNode',
                position: { x, y },
                data: {
                    value: heap[idx],
                    balanceFactor: idx, // Use label for index visualization if needed, but here let's just use it
                    highlighted: highlightedIndices.includes(idx)
                },
            })

            const left = 2 * idx + 1
            const right = 2 * idx + 2

            if (left < heap.length) {
                newEdges.push({
                    id: `e-${idx}-${left}`,
                    source: `heap-${idx}`,
                    target: `heap-${left}`,
                    style: { stroke: 'hsl(var(--primary))', strokeWidth: 2, opacity: 0.3 },
                    animated: highlightedIndices.includes(idx) && highlightedIndices.includes(left)
                })
                processNode(left, x - spacing, y + verticalSpacing, level + 1)
            }

            if (right < heap.length) {
                newEdges.push({
                    id: `e-${idx}-${right}`,
                    source: `heap-${idx}`,
                    target: `heap-${right}`,
                    style: { stroke: 'hsl(var(--primary))', strokeWidth: 2, opacity: 0.3 },
                    animated: highlightedIndices.includes(idx) && highlightedIndices.includes(right)
                })
                processNode(right, x + spacing, y + verticalSpacing, level + 1)
            }
        }

        processNode(0)
        setNodes(newNodes)
        setEdges(newEdges)
        fitView()
    }, [heap, highlightedIndices, setNodes, setEdges, fitView])

    return (
        <div className="w-full h-[400px] bg-card border rounded-xl overflow-hidden shadow-inner flex-1">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onInit={onInit}
                nodeTypes={nodeTypes}
                fitView
                proOptions={{ hideAttribution: true }}
            >
                <Background gap={20} size={1} />
                <Controls position="bottom-right" />
            </ReactFlow>
        </div>
    )
}
