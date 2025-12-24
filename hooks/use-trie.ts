"use client"

import { useState, useCallback } from "react"

export type TrieNode = {
    id: string
    char: string
    children: { [key: string]: TrieNode }
    isEndOfWord: boolean
}

export function useTrie() {
    const [root, setRoot] = useState<TrieNode>({
        id: "trie-root",
        char: "",
        children: {},
        isEndOfWord: false
    })
    const [highlightedPath, setHighlightedPath] = useState<string[]>([])
    const [isAnimating, setIsAnimating] = useState(false)

    const insert = useCallback(async (word: string) => {
        if (!word) return
        setIsAnimating(true)
        setHighlightedPath([])

        const newRoot = { ...root }
        let curr = newRoot
        const path: string[] = ["trie-root"]

        for (let i = 0; i < word.length; i++) {
            const char = word[i].toLowerCase()
            if (!curr.children[char]) {
                curr.children[char] = {
                    id: `trie-${Math.random().toString(36).substr(2, 9)}`,
                    char,
                    children: {},
                    isEndOfWord: false
                }
            }
            curr = curr.children[char]
            path.push(curr.id)

            // Animate path creation
            setHighlightedPath([...path])
            await new Promise(resolve => setTimeout(resolve, 300))
        }

        curr.isEndOfWord = true
        setRoot(newRoot)
        setIsAnimating(false)
    }, [root])

    const search = useCallback(async (word: string) => {
        if (!word) return
        setIsAnimating(true)
        setHighlightedPath([])

        let curr = root
        const path: string[] = ["trie-root"]
        let found = true

        for (let i = 0; i < word.length; i++) {
            const char = word[i].toLowerCase()
            if (!curr.children[char]) {
                found = false
                break
            }
            curr = curr.children[char]
            path.push(curr.id)
            setHighlightedPath([...path])
            await new Promise(resolve => setTimeout(resolve, 300))
        }

        if (!found || !curr.isEndOfWord) {
            setHighlightedPath([]) // Clear if not found
        }

        setIsAnimating(false)
        return found && curr.isEndOfWord
    }, [root])

    const clear = useCallback(() => {
        setRoot({
            id: "trie-root",
            char: "",
            children: {},
            isEndOfWord: false
        })
        setHighlightedPath([])
    }, [])

    return { root, insert, search, clear, highlightedPath, isAnimating }
}
