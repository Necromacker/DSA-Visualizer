"use client"

import { useState, useCallback } from "react"

export type SymbolEntry = {
    id: string
    name: string
    type: string
    scope: string
    level: number
}

export type SymbolTableState = {
    entries: SymbolEntry[]
    currentScope: string
    scopeLevel: number
    logs: string[]
    error: string | null
    highlightedId: string | null
}

export function useSymbolTable() {
    const [state, setState] = useState<SymbolTableState>({
        entries: [],
        currentScope: "global",
        scopeLevel: 0,
        logs: ["Symbol Table Initialized: Global scope created."],
        error: null,
        highlightedId: null
    })

    const addLog = (msg: string) => {
        setState(prev => ({
            ...prev,
            logs: [msg, ...prev.logs].slice(0, 10),
            error: null
        }))
    }

    const setError = (msg: string) => {
        setState(prev => ({
            ...prev,
            error: msg,
            logs: [`Error: ${msg}`, ...prev.logs].slice(0, 10)
        }))
    }

    const insert = useCallback((name: string, type: string) => {
        setState(prev => {
            // Check for duplicate in current scope
            const duplicate = prev.entries.find(
                e => e.name === name && e.level === prev.scopeLevel
            )

            if (duplicate) {
                return {
                    ...prev,
                    error: `Duplicate declaration: '${name}' already exists in scope '${prev.currentScope}'`,
                    logs: [`Error: Duplicate declaration of '${name}'`, ...prev.logs].slice(0, 10)
                }
            }

            const newEntry: SymbolEntry = {
                id: Math.random().toString(36).substr(2, 9),
                name,
                type,
                scope: prev.currentScope,
                level: prev.scopeLevel
            }

            return {
                ...prev,
                entries: [...prev.entries, newEntry],
                logs: [`Inserted '${name}' (${type}) into '${prev.currentScope}' scope.`, ...prev.logs].slice(0, 10),
                error: null,
                highlightedId: newEntry.id
            }
        })
    }, [])

    const lookup = useCallback((name: string) => {
        setState(prev => {
            // Find the most recent (highest level) match
            const entry = [...prev.entries].reverse().find(e => e.name === name)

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
                logs: [`Lookup: '${name}' found in '${entry.scope}' scope.`, ...prev.logs].slice(0, 10),
                error: null
            }
        })
    }, [])

    const enterScope = useCallback((name: string) => {
        setState(prev => ({
            ...prev,
            currentScope: name,
            scopeLevel: prev.scopeLevel + 1,
            logs: [`Entering scope '${name}' (Level ${prev.scopeLevel + 1})`, ...prev.logs].slice(0, 10),
            error: null
        }))
    }, [])

    const exitScope = useCallback(() => {
        setState(prev => {
            if (prev.scopeLevel === 0) {
                return {
                    ...prev,
                    error: "Cannot exit global scope",
                    logs: ["Error: Already at root scope.", ...prev.logs].slice(0, 10)
                }
            }

            // In some implementations, exiting scope removes local variables
            const newEntries = prev.entries.filter(e => e.level < prev.scopeLevel)

            return {
                ...prev,
                entries: newEntries,
                currentScope: prev.scopeLevel === 1 ? "global" : "local", // Simple logic for demo
                scopeLevel: prev.scopeLevel - 1,
                logs: [`Exited scope. Local variables cleared.`, ...prev.logs].slice(0, 10),
                error: null
            }
        })
    }, [])

    const clear = useCallback(() => {
        setState({
            entries: [],
            currentScope: "global",
            scopeLevel: 0,
            logs: ["Symbol Table Cleared."],
            error: null,
            highlightedId: null
        })
    }, [])

    return {
        state,
        insert,
        lookup,
        enterScope,
        exitScope,
        clear
    }
}
