"use client"

import { useState, useCallback } from "react"

export interface AVLNode {
  id: string
  value: number
  left: AVLNode | null
  right: AVLNode | null
  height: number
  balanceFactor: number
  x?: number
  y?: number
}

let nodeIdCounter = 0

export function useAVLTree() {
  const [tree, setTree] = useState<AVLNode | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [rotationMessage, setRotationMessage] = useState<string | null>(null)
  const [highlightedNodes, setHighlightedNodes] = useState<string[]>([])

  const getHeight = (node: AVLNode | null): number => (node ? node.height : 0)
  const getBalanceFactor = (node: AVLNode | null): number =>
    node ? getHeight(node.left) - getHeight(node.right) : 0

  const updateNodeProperties = (node: AVLNode): AVLNode => {
    const leftHeight = getHeight(node.left)
    const rightHeight = getHeight(node.right)
    return {
      ...node,
      height: Math.max(leftHeight, rightHeight) + 1,
      balanceFactor: leftHeight - rightHeight
    }
  }

  const rotateRight = (y: AVLNode): AVLNode => {
    const x = y.left!
    const T2 = x.right

    const newX = { ...x, right: updateNodeProperties({ ...y, left: T2 }) }
    return updateNodeProperties(newX)
  }

  const rotateLeft = (x: AVLNode): AVLNode => {
    const y = x.right!
    const T2 = y.left

    const newY = { ...y, left: updateNodeProperties({ ...x, right: T2 }) }
    return updateNodeProperties(newY)
  }

  const balance = (node: AVLNode, value: number): AVLNode => {
    const bf = getBalanceFactor(node)

    // Left Left Case
    if (bf > 1 && value < (node.left?.value ?? 0)) {
      setRotationMessage("LL Rotation")
      return rotateRight(node)
    }

    // Right Right Case
    if (bf < -1 && value > (node.right?.value ?? 0)) {
      setRotationMessage("RR Rotation")
      return rotateLeft(node)
    }

    // Left Right Case
    if (bf > 1 && value > (node.left?.value ?? 0)) {
      setRotationMessage("LR Rotation")
      const newNode = { ...node, left: rotateLeft(node.left!) }
      return rotateRight(newNode)
    }

    // Right Left Case
    if (bf < -1 && value < (node.right?.value ?? 0)) {
      setRotationMessage("RL Rotation")
      const newNode = { ...node, right: rotateRight(node.right!) }
      return rotateLeft(newNode)
    }

    return node
  }

  const insertNode = (node: AVLNode | null, value: number): AVLNode => {
    if (!node) {
      return {
        id: `avl-${nodeIdCounter++}`,
        value,
        left: null,
        right: null,
        height: 1,
        balanceFactor: 0
      }
    }

    let newNode: AVLNode
    if (value < node.value) {
      newNode = { ...node, left: insertNode(node.left, value) }
    } else if (value > node.value) {
      newNode = { ...node, right: insertNode(node.right, value) }
    } else {
      return node // Duplicate values not allowed
    }

    const updatedNode = updateNodeProperties(newNode)
    return balance(updatedNode, value)
  }

  const insert = useCallback(async (value: number) => {
    if (isNaN(value)) return
    setIsAnimating(true)
    setRotationMessage(null)

    // Simulate thinking/traversal time if needed
    await new Promise(resolve => setTimeout(resolve, 300))

    setTree(prev => insertNode(prev, value))

    setTimeout(() => {
      setIsAnimating(false)
      setRotationMessage(null)
    }, 1000)
  }, [])

  const clear = useCallback(() => {
    setTree(null)
    setRotationMessage(null)
    setHighlightedNodes([])
  }, [])

  return {
    tree,
    isAnimating,
    rotationMessage,
    highlightedNodes,
    insert,
    clear
  }
}