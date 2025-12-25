"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function PolynomialPage() {
  const router = useRouter()
  useEffect(() => {
    router.replace('/visualizer')
  }, [router])

  return null
}  