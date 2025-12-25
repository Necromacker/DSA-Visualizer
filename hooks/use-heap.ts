"use client"

import { useState, useCallback, useRef } from "react"

export function useHeap() {
  const [heap, setHeap] = useState<number[]>([])
  const [highlightedIndices, setHighlightedIndices] = useState<number[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [logs, setLogs] = useState<string[]>([])

  // Use a ref to track the current state for the async operations
  // to avoid closure staleness and help with StrictMode in some cases
  const heapRef = useRef<number[]>([])
  heapRef.current = heap

  const addLog = (msg: string) => {
    setLogs(prev => {
      // Simple check to avoid exact duplicate log messages if triggered twice rapidly
      if (prev.length > 0 && prev[0] === msg) return prev;
      return [msg, ...prev].slice(0, 10);
    })
  }

  const wait = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms))

  const insert = useCallback(async (val: number) => {
    if (isNaN(val)) return
    if (isAnimating) return // Lock

    setIsAnimating(true)

    let currentHeap = [...heapRef.current, val]
    let currentIdx = currentHeap.length - 1

    setHeap([...currentHeap])
    addLog(`Inserted ${val} (New Node)`)
    await wait()

    // Bubble up
    while (currentIdx > 0) {
      let parentIdx = Math.floor((currentIdx - 1) / 2)
      setHighlightedIndices([currentIdx, parentIdx])

      if (currentHeap[currentIdx] > currentHeap[parentIdx]) {
        addLog(`Swap: child ${currentHeap[currentIdx]} > parent ${currentHeap[parentIdx]}`)
        let temp = currentHeap[currentIdx]
        currentHeap[currentIdx] = currentHeap[parentIdx]
        currentHeap[parentIdx] = temp

        setHeap([...currentHeap])
        currentIdx = parentIdx
        await wait()
      } else {
        addLog(`Position OK: ${currentHeap[currentIdx]} <= parent ${currentHeap[parentIdx]}`)
        break
      }
    }

    setHighlightedIndices([])
    setIsAnimating(false)
  }, [isAnimating])

  const deleteRoot = useCallback(async () => {
    if (heapRef.current.length === 0 || isAnimating) return
    setIsAnimating(true)

    let currentHeap = [...heapRef.current]
    const rootVal = currentHeap[0]
    addLog(`Extracting Max: ${rootVal}`)

    if (currentHeap.length === 1) {
      setHeap([])
      setIsAnimating(false)
      return
    }

    const lastVal = currentHeap.pop()!
    currentHeap[0] = lastVal
    setHeap([...currentHeap])
    addLog(`Relocated ${lastVal} to root. Heapifying...`)
    await wait()

    // Sift down
    let currentIdx = 0
    while (true) {
      let left = 2 * currentIdx + 1
      let right = 2 * currentIdx + 2
      let largest = currentIdx

      if (left < currentHeap.length) {
        setHighlightedIndices([currentIdx, left])
        if (currentHeap[left] > currentHeap[largest]) {
          largest = left
        }
      }

      if (right < currentHeap.length) {
        setHighlightedIndices(prev => [...prev, right])
        if (currentHeap[right] > currentHeap[largest]) {
          largest = right
        }
      }

      if (largest !== currentIdx) {
        addLog(`Swap: ${currentHeap[currentIdx]} < ${currentHeap[largest]}`)
        let temp = currentHeap[currentIdx]
        currentHeap[currentIdx] = currentHeap[largest]
        currentHeap[largest] = temp

        setHeap([...currentHeap])
        currentIdx = largest
        await wait()
      } else {
        addLog(`Root satisfies heap property. Done.`)
        break
      }
    }

    setHighlightedIndices([])
    setIsAnimating(false)
  }, [isAnimating])

  const clear = useCallback(() => {
    setHeap([])
    setHighlightedIndices([])
    setLogs(["Heap cleared."])
  }, [])

  return { heap, insert, deleteRoot, clear, highlightedIndices, isAnimating, logs }
}