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
import { TrieNode } from "@/hooks/use-trie"
import TrieNodeView from './trie-node-view'
import { useEffect, useCallback, useState } from 'react'
import { useTheme } from 'next-themes'

interface TrieDisplayProps {
    root: TrieNode
    highlightedPath: string[]
}

const nodeTypes = {
    trieNode: TrieNodeView,
}

export function TrieDisplay({ root, highlightedPath }: TrieDisplayProps) {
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
        const newNodes: Node[] = []
        const newEdges: Edge[] = []

        const processNode = (
            node: TrieNode,
            x: number = 0,
            y: number = 0,
            level: number = 0,
            parentId?: string
        ) => {
            newNodes.push({
                id: node.id,
                type: 'trieNode',
                position: { x, y },
                data: {
                    char: node.char,
                    isEnd: node.isEndOfWord,
                    highlighted: highlightedPath.includes(node.id)
                },
            })

            if (parentId) {
                newEdges.push({
                    id: `${parentId}->${node.id}`,
                    source: parentId,
                    target: node.id,
                    style: {
                        stroke: highlightedPath.includes(node.id) && highlightedPath.includes(parentId)
                            ? 'hsl(var(--primary))'
                            : 'hsl(var(--muted-foreground)/0.2)',
                        strokeWidth: 2
                    },
                    animated: highlightedPath.includes(node.id) && highlightedPath.includes(parentId)
                })
            }

            const childrenEntries = Object.entries(node.children)
            if (childrenEntries.length > 0) {
                const baseSpacing = 60
                const spacing = Math.pow(1.6, Math.max(0, 4 - level)) * baseSpacing
                const verticalSpacing = 100
                const totalWidth = (childrenEntries.length - 1) * spacing

                childrenEntries.sort().forEach(([_, child], idx) => {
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

        processNode(root)
        setNodes(newNodes)
        setEdges(newEdges)
        fitView()
    }, [root, highlightedPath, setNodes, setEdges, fitView])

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
