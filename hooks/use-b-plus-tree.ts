"use client"

import { useState, useCallback } from "react"

export type BPlusNode = {
    id: string
    keys: number[]
    children: BPlusNode[]
    isLeaf: boolean
    next?: string | null // Pointer to next leaf
}

export function useBPlusTree(order: number = 3) {
    const [tree, setTree] = useState<BPlusNode | null>(null)
    const [isAnimating, setIsAnimating] = useState(false)
    const [logs, setLogs] = useState<string[]>([])

    const addLog = (msg: string) => {
        setLogs(prev => [msg, ...prev.logs].slice(0, 10))
    }

    const splitLeaf = (parent: BPlusNode, index: number): BPlusNode => {
        const child = parent.children[index]
        const midIndex = Math.floor(order / 2)
        const midKey = child.keys[midIndex]

        const newNode: BPlusNode = {
            id: `bp-leaf-${Math.random().toString(36).substr(2, 9)}`,
            keys: child.keys.slice(midIndex), // In B+, the midKey stays in the right leaf!
            children: [],
            isLeaf: true,
            next: child.next
        }

        const updatedChild: BPlusNode = {
            ...child,
            keys: child.keys.slice(0, midIndex),
            next: newNode.id
        }

        const newParent: BPlusNode = {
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

        addLog(`Splitting leaf: Key ${midKey} copied to index.`)
        return newParent
    }

    const splitInternal = (parent: BPlusNode, index: number): BPlusNode => {
        const child = parent.children[index]
        const midIndex = Math.floor((order - 1) / 2)
        const midKey = child.keys[midIndex]

        const newNode: BPlusNode = {
            id: `bp-int-${Math.random().toString(36).substr(2, 9)}`,
            keys: child.keys.slice(midIndex + 1),
            children: child.children.slice(midIndex + 1),
            isLeaf: false
        }

        const updatedChild: BPlusNode = {
            ...child,
            keys: child.keys.slice(0, midIndex),
            children: child.children.slice(0, midIndex + 1)
        }

        const newParent: BPlusNode = {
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

        addLog(`Splitting internal node: ${midKey} promoted.`)
        return newParent
    }

    const insertNotFull = (node: BPlusNode, key: number): BPlusNode => {
        let newKeys = [...node.keys]

        if (node.isLeaf) {
            if (!newKeys.includes(key)) {
                newKeys.push(key)
                newKeys.sort((a, b) => a - b)
            }
            return { ...node, keys: newKeys }
        } else {
            let i = node.keys.length - 1
            while (i >= 0 && key < node.keys[i]) i--
            i++

            let targetChild = node.children[i]
            if (targetChild.keys.length === order) { // Simple overflow check
                const splitNode = targetChild.isLeaf ? splitLeaf(node, i) : splitInternal(node, i)
                if (key >= splitNode.keys[i]) i++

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
                addLog(`Created root leaf with key ${key}`)
                return {
                    id: `bp-root`,
                    keys: [key],
                    children: [],
                    isLeaf: true,
                    next: null
                }
            }

            if (prev.keys.length === order) {
                const newRoot: BPlusNode = {
                    id: `bp-${Math.random().toString(36).substr(2, 9)}`,
                    keys: [],
                    children: [prev],
                    isLeaf: false
                }
                const splitRoot = prev.isLeaf ? splitLeaf(newRoot, 0) : splitInternal(newRoot, 0)
                return insertNotFull(splitRoot, key)
            } else {
                return insertNotFull(prev, key)
            }
        })

        setTimeout(() => setIsAnimating(false), 500)
    }, [order])

    const clear = useCallback(() => {
        setTree(null)
        setLogs(["B+ Tree cleared."])
    }, [])

    return { tree, insert, clear, isAnimating, logs }
}
