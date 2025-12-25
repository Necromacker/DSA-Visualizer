"use client"

import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    useNodesState,
    useEdgesState,
} from 'reactflow'
import 'reactflow/dist/style.css'
import AVLTreeNode from '../avl/avl-tree-node'
import { useEffect, useCallback } from 'react'
import { useTheme } from 'next-themes'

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
    const { theme } = useTheme()

    const calculatePositions = useCallback(() => {
        const newNodes: Node[] = []
        const newEdges: Edge[] = []

        if (heap.length === 0) {
            setNodes([])
            setEdges([])
            return
        }

        const baseSpacing = 160
        const verticalSpacing = 100

        heap.forEach((val, idx) => {
            const level = Math.floor(Math.log2(idx + 1))
            const positionInLevel = idx - (Math.pow(2, level) - 1)
            const nodesInLevel = Math.pow(2, level)

            const levelSpacing = Math.pow(1.8, 4 - level) * (baseSpacing / 4)
            const x = (positionInLevel - (nodesInLevel - 1) / 2) * levelSpacing
            const y = level * verticalSpacing

            newNodes.push({
                id: `heap-${idx}`,
                type: 'avlNode',
                position: { x, y },
                data: {
                    value: val,
                    balanceFactor: idx, // Pass index as BF for display or just use for ID
                    highlighted: highlightedIndices.includes(idx)
                },
            })

            if (idx > 0) {
                const parentIdx = Math.floor((idx - 1) / 2)
                newEdges.push({
                    id: `heap-edge-${parentIdx}-${idx}`,
                    source: `heap-${parentIdx}`,
                    target: `heap-${idx}`,
                    style: { stroke: 'hsl(var(--primary))', strokeWidth: 1.5, opacity: 0.4 }, // Reduced strokeWidth
                })
            }
        })

        setNodes(newNodes)
        setEdges(newEdges)
    }, [heap, highlightedIndices, setNodes, setEdges])

    useEffect(() => {
        calculatePositions()
    }, [heap, highlightedIndices, calculatePositions])

    return (
        <div className="w-full h-[400px] bg-card border rounded-xl overflow-hidden shadow-inner relative mt-6">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.2 }}
                proOptions={{ hideAttribution: true }}
            >
                <Background
                    color={theme === 'dark' ? '#333' : '#ccc'}
                    gap={20}
                    size={1}
                />
                <Controls position="bottom-right" />
            </ReactFlow>
        </div>
    )
}
