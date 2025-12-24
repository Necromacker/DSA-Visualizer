"use client"

import { useState, useCallback } from 'react'

export type HashFunctionType = 'division' | 'multiplication' | 'mid-square' | 'folding' | 'extraction' | 'universal'
export type CollisionResolutionType = 'linear' | 'quadratic' | 'double' | 'chaining'

interface HashState {
    table: (number | number[] | null)[]
    size: number
    count: number
    lastIndex: number | null
    lastValue: number | null
    collision: boolean
    probeCount: number
    steps: string[]
}

export function useHashing(initialSize: number = 10) {
    const [state, setState] = useState<HashState>({
        table: Array(initialSize).fill(null),
        size: initialSize,
        count: 0,
        lastIndex: null,
        lastValue: null,
        collision: false,
        probeCount: 0,
        steps: []
    })

    const calculateHash = useCallback((key: number, size: number, type: HashFunctionType): { index: number, steps: string[] } => {
        let index = 0
        let steps: string[] = []

        switch (type) {
            case 'division':
                index = key % size
                steps.push(`Formula: ${key} % ${size}`)
                steps.push(`Result: ${index}`)
                break
            case 'multiplication':
                const A = 0.6180339887 // (sqrt(5)-1)/2
                const frac = (key * A) % 1
                index = Math.floor(size * frac)
                steps.push(`Formula: floor(${size} * ((${key} * 0.618) % 1))`)
                steps.push(`Fraction: ${frac.toFixed(4)}`)
                steps.push(`Result: ${index}`)
                break
            case 'mid-square':
                const squared = key * key
                const squaredStr = squared.toString()
                const mid = squaredStr.substring(Math.floor(squaredStr.length / 4), Math.floor(squaredStr.length / 4) + 2)
                index = parseInt(mid || '0') % size
                steps.push(`Squared: ${key}² = ${squared}`)
                steps.push(`Mid digits: ${mid}`)
                steps.push(`Result: ${index}`)
                break
            case 'folding':
                const str = key.toString()
                let sum = 0
                for (let i = 0; i < str.length; i += 2) {
                    sum += parseInt(str.substring(i, i + 2))
                }
                index = sum % size
                steps.push(`Groups: ${str.match(/.{1,2}/g)?.join(' + ')}`)
                steps.push(`Sum: ${sum}`)
                steps.push(`Result: ${index}`)
                break
            case 'extraction':
                const s = key.toString()
                const extracted = s.charAt(0) + s.charAt(s.length - 1)
                index = parseInt(extracted) % size
                steps.push(`Extracted digits: ${s.charAt(0)}, ${s.charAt(s.length - 1)}`)
                steps.push(`Result: ${index}`)
                break
            case 'universal':
                // Simplified universal hash
                const a = 3, b = 4, p = 101
                index = ((a * key + b) % p) % size
                steps.push(`Formula: ((3 * ${key} + 4) % 101) % ${size}`)
                steps.push(`Result: ${index}`)
                break
        }

        return { index, steps }
    }, [])

    const insert = useCallback(async (
        key: number,
        fnType: HashFunctionType,
        resType: CollisionResolutionType,
        onStep?: (msg: string) => void
    ) => {
        const { index: initialIndex, steps: initialSteps } = calculateHash(key, state.size, fnType)

        let currentTable = [...state.table]
        let collision = false
        let probeCount = 0
        let finalIndex = initialIndex
        let currentSteps = [...initialSteps]

        if (resType === 'chaining') {
            if (currentTable[initialIndex] === null) {
                currentTable[initialIndex] = [key]
            } else {
                collision = true
                if (Array.isArray(currentTable[initialIndex])) {
                    (currentTable[initialIndex] as number[]).push(key)
                }
            }
        } else {
            // Probing
            let i = 0
            while (i < state.size) {
                let probeIdx = initialIndex
                if (resType === 'linear') {
                    probeIdx = (initialIndex + i) % state.size
                    currentSteps.push(`Probe ${i}: (${initialIndex} + ${i}) % ${state.size} = ${probeIdx}`)
                } else if (resType === 'quadratic') {
                    probeIdx = (initialIndex + i * i) % state.size
                    currentSteps.push(`Probe ${i}: (${initialIndex} + ${i}²) % ${state.size} = ${probeIdx}`)
                } else if (resType === 'double') {
                    const hash2 = 7 - (key % 7)
                    probeIdx = (initialIndex + i * hash2) % state.size
                    currentSteps.push(`Probe ${i}: (${initialIndex} + ${i} * ${hash2}) % ${state.size} = ${probeIdx}`)
                }

                if (currentTable[probeIdx] === null) {
                    finalIndex = probeIdx
                    currentTable[probeIdx] = key
                    break
                } else {
                    collision = true
                    probeCount++
                    i++
                }
            }
        }

        setState(prev => ({
            ...prev,
            table: currentTable,
            count: prev.count + 1,
            lastIndex: finalIndex,
            lastValue: key,
            collision,
            probeCount,
            steps: currentSteps
        }))

        // Automatic rehashing if load factor > 0.7
        if ((state.count + 1) / state.size > 0.7) {
            // Rehash implementation will be called here if needed
        }
    }, [state, calculateHash])

    const rehash = useCallback((newSize: number) => {
        // Basic rehash logic
        const oldKeys: number[] = []
        state.table.forEach(item => {
            if (item !== null) {
                if (Array.isArray(item)) {
                    oldKeys.push(...item)
                } else {
                    oldKeys.push(item)
                }
            }
        })

        let newTable = Array(newSize).fill(null)
        // Simplified reinsertion for demonstration
        // In real use, we'd loop keys and use insert logic
        setState(prev => ({
            ...prev,
            table: newTable,
            size: newSize,
            count: 0,
            steps: [`Rehashing to size ${newSize}...`]
        }))
    }, [state])

    const clear = () => {
        setState({
            table: Array(state.size).fill(null),
            size: state.size,
            count: 0,
            lastIndex: null,
            lastValue: null,
            collision: false,
            probeCount: 0,
            steps: []
        })
    }

    return {
        state,
        insert,
        rehash,
        clear
    }
}
