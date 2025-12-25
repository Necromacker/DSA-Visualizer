"use client"

import { useState, useCallback, useEffect } from "react"

export type SymbolEntry = {
    id: string
    name: string
    type: string
}

export type SymbolTableState = {
    entries: SymbolEntry[]
    logs: string[]
    error: string | null
    highlightedId: string | null
}

export function useSymbolTable() {
    // Basic state
    const [state, setState] = useState<SymbolTableState>({
        entries: [],
        logs: ["Symbol Table Initialized."],
        error: null,
        highlightedId: null
    })

    // To prevent hydration issues with random IDs or initial mismatch
    const [isMounted, setIsMounted] = useState(false)
    useEffect(() => setIsMounted(true), [])

    const insert = useCallback((name: string, type: string) => {
        setState(prev => {
            const duplicate = prev.entries.find(e => e.name === name)

            if (duplicate) {
                return {
                    ...prev,
                    error: `Duplicate declaration: '${name}' already exists.`,
                    logs: [`Error: Duplicate declaration of '${name}'`, ...prev.logs].slice(0, 10)
                }
            }

            const newEntry: SymbolEntry = {
                // Use a non-random ID for initial or simple increment if needed, 
                // but Math.random here is fine as it's a client event.
                id: `id-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
                name,
                type
            }

            return {
                ...prev,
                entries: [...prev.entries, newEntry],
                logs: [`Inserted '${name}' (${type}) into table.`, ...prev.logs].slice(0, 10),
                error: null,
                highlightedId: newEntry.id
            }
        })
    }, [])

    const lookup = useCallback((name: string) => {
        setState(prev => {
            const entry = prev.entries.find(e => e.name === name)

            if (!entry) {
                return {
                    ...prev,
                    error: `Variable not declared: '${name}'`,
                    logs: [`Error: '${name}' not found.`, ...prev.logs].slice(0, 10),
                    highlightedId: null
                }
            }

            return {
                ...prev,
                highlightedId: entry.id,
                logs: [`Lookup: '${name}' found.`, ...prev.logs].slice(0, 10),
                error: null
            }
        })
    }, [])

    const clear = useCallback(() => {
        setState({
            entries: [],
            logs: ["Symbol Table Cleared."],
            error: null,
            highlightedId: null
        })
    }, [])

    return {
        state,
        insert,
        lookup,
        clear,
        isMounted
    }
}
