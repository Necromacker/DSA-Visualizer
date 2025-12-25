"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function MessageQueuePage() {
  const router = useRouter()
  useEffect(() => {
    router.replace('/visualizer')
  }, [router])

  return null
}  