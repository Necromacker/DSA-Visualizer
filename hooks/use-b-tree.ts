"use client"

import { useState, useCallback } from "react"

export type BTreeNode = {
    id: string
    keys: number[]
    children: BTreeNode[]
    isLeaf: boolean
}

export function useBTree(order: number = 3) {
    const [tree, setTree] = useState<BTreeNode | null>(null)
    const [isAnimating, setIsAnimating] = useState(false)
    const [logs, setLogs] = useState<string[]>([])

    const addLog = (msg: string) => {
        setLogs(prev => [msg, ...prev.logs].slice(0, 10))
    }

    const splitChild = (parent: BTreeNode, index: number): BTreeNode => {
        const child = parent.children[index]
        const midIndex = Math.floor((order - 1) / 2)
        const midKey = child.keys[midIndex]

        const newNode: BTreeNode = {
            id: `btree-${Math.random().toString(36).substr(2, 9)}`,
            keys: child.keys.slice(midIndex + 1),
            children: child.children.slice(midIndex + 1),
            isLeaf: child.isLeaf
        }

        const updatedChild: BTreeNode = {
            ...child,
            keys: child.keys.slice(0, midIndex),
            children: child.children.slice(0, midIndex + 1)
        }

        const newParent: BTreeNode = {
            ...parent,
            keys: [
                ...parent.keys.slice(0, index),
                midKey,
                ...parent.keys.slice(index)
            ],
            children: [
                ...parent.children.slice(0, index),
                updatedChild,
                newNode,
                ...parent.children.slice(index + 1)
            ]
        }

        addLog(`Splitting node: Promoting ${midKey} to parent.`)
        return newParent
    }

    const insertNotFull = (node: BTreeNode, key: number): BTreeNode => {
        let newKeys = [...node.keys]

        if (node.isLeaf) {
            newKeys.push(key)
            newKeys.sort((a, b) => a - b)
            return { ...node, keys: newKeys }
        } else {
            let i = node.keys.length - 1
            while (i >= 0 && key < node.keys[i]) i--
            i++

            let targetChild = node.children[i]
            if (targetChild.keys.length === order - 1) {
                const splitNode = splitChild(node, i)
                if (key > splitNode.keys[i]) i++

                // After split, we need to insertInto this node's updated child
                const updatedChildren = [...splitNode.children]
                updatedChildren[i] = insertNotFull(updatedChildren[i], key)
                return { ...splitNode, children: updatedChildren }
            } else {
                const updatedChildren = [...node.children]
                updatedChildren[i] = insertNotFull(updatedChildren[i], key)
                return { ...node, children: updatedChildren }
            }
        }
    }

    const insert = useCallback((key: number) => {
        if (isNaN(key)) return
        setIsAnimating(true)

        setTree(prev => {
            if (!prev) {
                addLog(`Created root with key ${key}`)
                return {
                    id: `btree-root`,
                    keys: [key],
                    children: [],
                    isLeaf: true
                }
            }

            if (prev.keys.length === order - 1) {
                const newRoot: BTreeNode = {
                    id: `btree-${Math.random().toString(36).substr(2, 9)}`,
                    keys: [],
                    children: [prev],
                    isLeaf: false
                }
                const splitRoot = splitChild(newRoot, 0)
                return insertNotFull(splitRoot, key)
            } else {
                return insertNotFull(prev, key)
            }
        })

        setTimeout(() => setIsAnimating(false), 500)
    }, [order])

    const clear = useCallback(() => {
        setTree(null)
        setLogs(["Tree cleared."])
    }, [])

    return { tree, insert, clear, isAnimating, logs }
}
