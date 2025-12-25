"use client"

import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    useNodesState,
    useEdgesState,
    ReactFlowInstance,
    MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { BPlusNode } from "@/hooks/use-b-plus-tree"
import BPlusNodeView from './b-plus-node-view'
import { useEffect, useCallback, useState } from 'react'
import { useTheme } from 'next-themes'

interface BPlusTreeDisplayProps {
    tree: BPlusNode | null
}

const nodeTypes = {
    bpNode: BPlusNodeView,
}

export function BPlusTreeDisplay({ tree }: BPlusTreeDisplayProps) {
    const [nodes, setNodes, onNodesChange] = useNodesState([])
    const [edges, setEdges, onEdgesChange] = useEdgesState([])
    const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null)
    const { theme } = useTheme()

    const onInit = useCallback((flowInstance: ReactFlowInstance) => {
        setReactFlowInstance(flowInstance)
    }, [])

    const fitView = useCallback(() => {
        if (reactFlowInstance) {
            setTimeout(() => {
                reactFlowInstance.fitView({
                    padding: 0.2,
                    duration: 400,
                    maxZoom: 1.2,
                })
            }, 50)
        }
    }, [reactFlowInstance])

    useEffect(() => {
        if (!tree) {
            setNodes([])
            setEdges([])
            return
        }

        const newNodes: Node[] = []
        const newEdges: Edge[] = []
        const leafNodes: { id: string, x: number, y: number }[] = []

        const processNode = (
            node: BPlusNode,
            x: number = 0,
            y: number = 0,
            level: number = 0,
            parentId?: string
        ) => {
            const baseSpacing = 120 // Reduced from 200
            const spacing = Math.pow(2.0, Math.max(0, 3 - level)) * baseSpacing // Reduced multiplier
            const verticalSpacing = 100 // Reduced from 150

            newNodes.push({
                id: node.id,
                type: 'bpNode',
                position: { x, y },
                data: {
                    keys: node.keys,
                    isLeaf: node.isLeaf,
                    hasNext: !!node.next
                },
            })

            if (node.isLeaf) {
                leafNodes.push({ id: node.id, x, y })
            }

            if (parentId) {
                newEdges.push({
                    id: `${parentId}->${node.id}`,
                    source: parentId,
                    target: node.id,
                    style: { stroke: 'hsl(var(--primary))', strokeWidth: 1.5, opacity: 0.3 }, // Reduced strokeWidth
                })
            }

            if (node.children.length > 0) {
                const totalWidth = (node.children.length - 1) * spacing
                node.children.forEach((child, idx) => {
                    const childX = x - totalWidth / 2 + idx * spacing
                    processNode(
                        child,
                        childX,
                        y + verticalSpacing,
                        level + 1,
                        node.id
                    )
                })
            }
        }

        processNode(tree)

        // Add leaf link edges
        for (let i = 0; i < leafNodes.length - 1; i++) {
            newEdges.push({
                id: `leaf-link-${i}`,
                source: leafNodes[i].id,
                target: leafNodes[i + 1].id,
                type: 'smoothstep',
                animated: true,
                style: { stroke: '#10b981', strokeWidth: 1.5, strokeDasharray: '4,4' }, // Reduced strokeWidth
                markerEnd: {
                    type: MarkerType.ArrowClosed,
                    color: '#10b981',
                },
            })
        }

        setNodes(newNodes)
        setEdges(newEdges)
        fitView()
    }, [tree, setNodes, setEdges, fitView])

    return (
        <div className="w-full h-[600px] bg-card border rounded-xl overflow-hidden shadow-inner relative">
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
