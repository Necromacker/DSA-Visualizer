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
import { BTreeNode } from "@/hooks/use-b-tree"
import BTreeNodeView from './b-tree-node-view'
import { useEffect, useCallback, useState } from 'react'
import { useTheme } from 'next-themes'

interface BTreeDisplayProps {
    tree: BTreeNode | null
}

const nodeTypes = {
    btreeNode: BTreeNodeView,
}

export function BTreeDisplay({ tree }: BTreeDisplayProps) {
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
                    maxZoom: 1.5,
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

        const processNode = (
            node: BTreeNode,
            x: number = 0,
            y: number = 0,
            level: number = 0,
            parentId?: string
        ) => {
            // Calculate horizontal spacing based on node width and total possible children
            const baseSpacing = 150
            const spacing = Math.pow(2.2, Math.max(0, 3 - level)) * baseSpacing
            const verticalSpacing = 120

            newNodes.push({
                id: node.id,
                type: 'btreeNode',
                position: { x, y },
                data: {
                    keys: node.keys,
                    isLeaf: node.isLeaf
                },
            })

            if (parentId) {
                newEdges.push({
                    id: `${parentId}->${node.id}`,
                    source: parentId,
                    target: node.id,
                    style: { stroke: 'hsl(var(--primary))', strokeWidth: 2, opacity: 0.5 },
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
