"use client"

import { useState, useCallback } from "react"

export type BTreeNode = {
    id: string
    keys: number[]
    children: BTreeNode[]
    isLeaf: boolean
}

const performBTreeInsert = (
    order: number,
    tree: BTreeNode | null,
    key: number,
    onLog: (msg: string) => void
): BTreeNode => {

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

        onLog(`Splitting node: Promoting ${midKey} to parent.`)
        return newParent
    }

    const insertNotFull = (node: BTreeNode, k: number): BTreeNode => {
        let newKeys = [...node.keys]

        if (node.isLeaf) {
            newKeys.push(k)
            newKeys.sort((a, b) => a - b)
            return { ...node, keys: newKeys }
        } else {
            let i = node.keys.length - 1
            while (i >= 0 && k < node.keys[i]) i--
            i++

            let targetChild = node.children[i]
            if (targetChild.keys.length === order - 1) {
                const splitNode = splitChild(node, i)
                if (k > splitNode.keys[i]) i++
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
        onLog(`Created root with key ${key}`)
        return {
            id: `btree-root`,
            keys: [key],
            children: [],
            isLeaf: true
        }
    }

    if (tree.keys.length === order - 1) {
        const newRoot: BTreeNode = {
            id: `btree-${Math.random().toString(36).substr(2, 9)}`,
            keys: [],
            children: [tree],
            isLeaf: false
        }
        const splitRoot = splitChild(newRoot, 0)
        return insertNotFull(splitRoot, key)
    } else {
        return insertNotFull(tree, key)
    }
}

export function useBTree(order: number = 3) {
    const [tree, setTree] = useState<BTreeNode | null>(null)
    const [isAnimating, setIsAnimating] = useState(false)
    const [logs, setLogs] = useState<string[]>([])

    const insert = useCallback((key: number) => {
        if (isNaN(key)) return
        setIsAnimating(true)

        const newLogs: string[] = []
        const logCollector = (msg: string) => {
            newLogs.push(msg)
        }

        setTree(prev => {
            const nextTree = performBTreeInsert(order, prev, key, logCollector)
            // Note: logCollector will be called during this, we apply them after
            return nextTree
        })

        // We need to handle logs after the tree update to avoid double logging
        // But since performBTreeInsert is pure except for logCollector, we can call it twice if React does,
        // so we actually should handle logs outside setTree if possible.
        // Wait, if I call it twice, logs will double. 
        // Let's call it ONCE outside setTree to get the new state and logs.

        setIsAnimating(false)
    }, [order, tree])

    // Redefining insert to be more robust
    const robustInsert = useCallback((key: number) => {
        if (isNaN(key)) return
        setIsAnimating(true)

        const localLogs: string[] = []
        const nextTree = performBTreeInsert(order, tree, key, (msg) => localLogs.push(msg))

        setTree(nextTree)
        if (localLogs.length > 0) {
            setLogs(prev => [...localLogs.reverse(), ...prev].slice(0, 10))
        }

        setTimeout(() => setIsAnimating(false), 500)
    }, [order, tree])

    const clear = useCallback(() => {
        setTree(null)
        setLogs(["Tree cleared."])
    }, [])

    return { tree, insert: robustInsert, clear, isAnimating, logs }
}
