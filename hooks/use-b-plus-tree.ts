"use client"

import { useState, useCallback } from "react"

export type BPlusNode = {
    id: string
    keys: number[]
    children: BPlusNode[]
    isLeaf: boolean
    next?: string | null
}

const performBPlusInsert = (
    order: number,
    tree: BPlusNode | null,
    key: number,
    onLog: (msg: string) => void
): BPlusNode => {

    const splitLeaf = (parent: BPlusNode, index: number): BPlusNode => {
        const child = parent.children[index]
        const midIndex = Math.floor(order / 2)
        const midKey = child.keys[midIndex]

        const newNode: BPlusNode = {
            id: `bp-leaf-${Math.random().toString(36).substring(2, 9)}`,
            keys: child.keys.slice(midIndex),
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

        onLog(`Splitting leaf: Key ${midKey} copied to index.`)
        return newParent
    }

    const splitInternal = (parent: BPlusNode, index: number): BPlusNode => {
        const child = parent.children[index]
        const midIndex = Math.floor((order - 1) / 2)
        const midKey = child.keys[midIndex]

        const newNode: BPlusNode = {
            id: `bp-int-${Math.random().toString(36).substring(2, 9)}`,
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

        onLog(`Splitting internal node: ${midKey} promoted.`)
        return newParent
    }

    const insertNotFull = (node: BPlusNode, k: number): BPlusNode => {
        const newKeys = [...node.keys]
        if (node.isLeaf) {
            if (!newKeys.includes(k)) {
                newKeys.push(k)
                newKeys.sort((a, b) => a - b)
            }
            return { ...node, keys: newKeys }
        } else {
            let i = node.keys.length - 1
            while (i >= 0 && k < node.keys[i]) i--
            i++

            let targetChild = node.children[i]
            if (targetChild.keys.length === order) {
                const splitNode = targetChild.isLeaf ? splitLeaf(node, i) : splitInternal(node, i)
                if (k >= splitNode.keys[i]) i++
                const updatedChildren = [...splitNode.children]
                updatedChildren[i] = insertNotFull(updatedChildren[i], k)
                return { ...splitNode, children: updatedChildren }
            } else {
                const updatedChildren = [...node.children]
                updatedChildren[i] = insertNotFull(updatedChildren[i], k)
                return { ...node, children: updatedChildren }
            }
        }
    }

    if (!tree) {
        onLog(`Created root leaf with key ${key}`)
        return {
            id: `bp-root`,
            keys: [key],
            children: [],
            isLeaf: true,
            next: null
        }
    }

    if (tree.keys.length === order) {
        const newRoot: BPlusNode = {
            id: `bp-${Math.random().toString(36).substring(2, 9)}`,
            keys: [],
            children: [tree],
            isLeaf: false
        }
        const splitRoot = tree.isLeaf ? splitLeaf(newRoot, 0) : splitInternal(newRoot, 0)
        return insertNotFull(splitRoot, key)
    } else {
        return insertNotFull(tree, key)
    }
}

export function useBPlusTree(order: number = 3) {
    const [tree, setTree] = useState<BPlusNode | null>(null)
    const [isAnimating, setIsAnimating] = useState(false)
    const [logs, setLogs] = useState<string[]>([])

    const insert = useCallback((key: number) => {
        if (isNaN(key)) return
        setIsAnimating(true)

        const localLogs: string[] = []
        const nextTree = performBPlusInsert(order, tree, key, (msg) => localLogs.push(msg))

        setTree(nextTree)
        if (localLogs.length > 0) {
            setLogs(prev => [...localLogs.reverse(), ...prev].slice(0, 10))
        }

        setTimeout(() => setIsAnimating(false), 500)
    }, [order, tree])

    const clear = useCallback(() => {
        setTree(null)
        setLogs(["B+ Tree cleared."])
    }, [])

    return { tree, insert, clear, isAnimating, logs }
}
