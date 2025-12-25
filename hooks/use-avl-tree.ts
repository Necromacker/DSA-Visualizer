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

// Pure recursive function for insertion to keep state updates predictable
const performInsertion = (
  node: AVLNode | null,
  value: number,
  onRotation: (msg: string) => void
): AVLNode => {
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

  const getHeight = (n: AVLNode | null): number => (n ? n.height : 0)
  const getBF = (n: AVLNode | null): number => n ? getHeight(n.left) - getHeight(n.right) : 0

  const updateProps = (n: AVLNode): AVLNode => {
    const lH = getHeight(n.left)
    const rH = getHeight(n.right)
    return {
      ...n,
      height: Math.max(lH, rH) + 1,
      balanceFactor: lH - rH
    }
  }

  const rotateR = (y: AVLNode): AVLNode => {
    const x = y.left!
    const T2 = x.right
    onRotation(`Right Rotation at ${y.value}`)
    const newY = updateProps({ ...y, left: T2 })
    return updateProps({ ...x, right: newY })
  }

  const rotateL = (x: AVLNode): AVLNode => {
    const y = x.right!
    const T2 = y.left
    onRotation(`Left Rotation at ${x.value}`)
    const newX = updateProps({ ...x, right: T2 })
    return updateProps({ ...y, left: newX })
  }

  let nextNode: AVLNode
  if (value < node.value) {
    nextNode = { ...node, left: performInsertion(node.left, value, onRotation) }
  } else if (value > node.value) {
    nextNode = { ...node, right: performInsertion(node.right, value, onRotation) }
  } else {
    return node
  }

  const updated = updateProps(nextNode)
  const bf = getBF(updated)

  // LL
  if (bf > 1 && value < (updated.left?.value ?? 0)) return rotateR(updated)
  // RR
  if (bf < -1 && value > (updated.right?.value ?? 0)) return rotateL(updated)
  // LR
  if (bf > 1 && value > (updated.left?.value ?? 0)) {
    onRotation(`LR: Left at ${updated.left!.value}, then Right at ${updated.value}`)
    return rotateR({ ...updated, left: rotateL(updated.left!) })
  }
  // RL
  if (bf < -1 && value < (updated.right?.value ?? 0)) {
    onRotation(`RL: Right at ${updated.right!.value}, then Left at ${updated.value}`)
    return rotateL({ ...updated, right: rotateR(updated.right!) })
  }

  return updated
}

export function useAVLTree() {
  const [tree, setTree] = useState<AVLNode | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [rotationMessage, setRotationMessage] = useState<string | null>(null)
  const [rotationHistory, setRotationHistory] = useState<string[]>([])
  const [highlightedNodes, setHighlightedNodes] = useState<string[]>([])

  const insert = useCallback(async (value: number) => {
    if (isNaN(value)) return
    setIsAnimating(true)

    // We'll collect rotations in a local array and apply them at once
    const rotations: string[] = []
    const handleRotation = (msg: string) => {
      rotations.push(msg)
    }

    const newTree = performInsertion(tree, value, handleRotation)

    setTree(newTree)
    if (rotations.length > 0) {
      setRotationMessage(rotations[rotations.length - 1])
      setRotationHistory(prev => [...rotations.reverse(), ...prev].slice(0, 10))
    }

    setTimeout(() => {
      setIsAnimating(false)
      setRotationMessage(null)
    }, 1000)
  }, [tree])

  const clear = useCallback(() => {
    setTree(null)
    setRotationMessage(null)
    setRotationHistory([])
    setHighlightedNodes([])
  }, [])

  return {
    tree,
    isAnimating,
    rotationMessage,
    rotationHistory,
    highlightedNodes,
    insert,
    clear
  }
}