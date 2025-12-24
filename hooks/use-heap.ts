"use client"

import { useState, useCallback } from "react"

export function useHeap() {
  const [heap, setHeap] = useState<number[]>([])
  const [highlightedIndices, setHighlightedIndices] = useState<number[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [logs, setLogs] = useState<string[]>([])

  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev.logs].slice(0, 10))
  }

  const wait = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms))

  const insert = useCallback(async (val: number) => {
    if (isNaN(val)) return
    setIsAnimating(true)

    let newHeap = [...heap, val]
    let currentIdx = newHeap.length - 1
    setHeap(newHeap)
    addLog(`Inserted ${val} at index ${currentIdx}`)
    await wait()

    // Bubble up
    while (currentIdx > 0) {
      let parentIdx = Math.floor((currentIdx - 1) / 2)
      setHighlightedIndices([currentIdx, parentIdx])
      addLog(`Comparing child ${newHeap[currentIdx]} with parent ${newHeap[parentIdx]}`)
      await wait()

      if (newHeap[currentIdx] > newHeap[parentIdx]) {
        addLog(`Swapping ${newHeap[currentIdx]} and ${newHeap[parentIdx]}`)
        let temp = newHeap[currentIdx]
        newHeap[currentIdx] = newHeap[parentIdx]
        newHeap[parentIdx] = temp
        setHeap([...newHeap])
        currentIdx = parentIdx
        await wait()
      } else {
        break
      }
    }

    setHighlightedIndices([])
    setIsAnimating(false)
  }, [heap])

  const deleteRoot = useCallback(async () => {
    if (heap.length === 0) return
    setIsAnimating(true)

    let newHeap = [...heap]
    const rootVal = newHeap[0]
    addLog(`Extracting Max: ${rootVal}`)

    if (newHeap.length === 1) {
      setHeap([])
      setIsAnimating(false)
      return
    }

    const lastVal = newHeap.pop()!
    newHeap[0] = lastVal
    setHeap([...newHeap])
    addLog(`Moved ${lastVal} to root. Starting heapify...`)
    await wait()

    // Sift down
    let currentIdx = 0
    while (true) {
      let left = 2 * currentIdx + 1
      let right = 2 * currentIdx + 2
      let largest = currentIdx

      if (left < newHeap.length) {
        setHighlightedIndices([currentIdx, left])
        if (newHeap[left] > newHeap[largest]) {
          largest = left
        }
      }

      if (right < newHeap.length) {
        setHighlightedIndices(prev => [...prev, right])
        if (newHeap[right] > newHeap[largest]) {
          largest = right
        }
      }

      if (largest !== currentIdx) {
        addLog(`Swapping ${newHeap[currentIdx]} with ${newHeap[largest]}`)
        let temp = newHeap[currentIdx]
        newHeap[currentIdx] = newHeap[largest]
        newHeap[largest] = temp
        setHeap([...newHeap])
        currentIdx = largest
        await wait()
      } else {
        break
      }
    }

    setHighlightedIndices([])
    setIsAnimating(false)
  }, [heap])

  const clear = useCallback(() => {
    setHeap([])
    setHighlightedIndices([])
    setLogs(["Heap cleared."])
  }, [])

  return { heap, insert, deleteRoot, clear, highlightedIndices, isAnimating, logs }
}