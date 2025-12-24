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
import { AVLNode } from "@/hooks/use-avl-tree"
import AVLTreeNode from './avl-tree-node'
import { useEffect, useCallback, useState } from 'react'
import { useTheme } from 'next-themes'

interface AVLTreeDisplayProps {
    tree: AVLNode | null
    highlightedNodes: string[]
}

const nodeTypes = {
    avlNode: AVLTreeNode,
}

export function AVLTreeDisplay({ tree, highlightedNodes }: AVLTreeDisplayProps) {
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
            node: AVLNode,
            x: number = 0,
            y: number = 0,
            level: number = 0,
            parentId?: string
        ) => {
            const baseSpacing = 80
            const spacing = Math.pow(1.8, Math.max(0, 3 - level)) * baseSpacing
            const verticalSpacing = 100

            newNodes.push({
                id: node.id,
                type: 'avlNode',
                position: { x, y },
                data: {
                    id: node.id,
                    value: node.value,
                    balanceFactor: node.balanceFactor,
                    highlighted: highlightedNodes.includes(node.id)
                },
            })

            if (parentId) {
                newEdges.push({
                    id: `${parentId}->${node.id}`,
                    source: parentId,
                    target: node.id,
                    type: 'default',
                    style: {
                        stroke: 'hsl(var(--primary))',
                        strokeWidth: 2,
                        opacity: 0.5,
                    },
                })
            }

            if (node.left) {
                processNode(
                    node.left,
                    x - spacing,
                    y + verticalSpacing,
                    level + 1,
                    node.id
                )
            }

            if (node.right) {
                processNode(
                    node.right,
                    x + spacing,
                    y + verticalSpacing,
                    level + 1,
                    node.id
                )
            }
        }

        processNode(tree)
        setNodes(newNodes)
        setEdges(newEdges)
        fitView()
    }, [tree, highlightedNodes, setNodes, setEdges, fitView])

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
                fitViewOptions={{
                    padding: 0.2,
                    maxZoom: 1.5,
                }}
                minZoom={0.1}
                maxZoom={2}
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
