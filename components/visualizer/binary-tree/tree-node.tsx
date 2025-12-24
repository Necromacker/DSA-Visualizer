"use client"

import { Handle, Position } from 'reactflow'
import { motion } from 'framer-motion'

export default function TreeNode({ data }: { data: { id: string, value: number, highlighted: boolean } }) {
  return (
    <>
      <Handle type="target" position={Position.Top} />
      <motion.div
        className={`
          w-[50px] h-[50px] 
          rounded-full flex items-center justify-center 
          border-2 
          font-bold
          ${data.highlighted
            ? 'bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/50'
            : 'bg-background border-primary text-foreground'}
        `}
        animate={{
          scale: data.highlighted ? 1.2 : 1,
          transition: { type: "spring", stiffness: 300, damping: 20 }
        }}
      >
        {data.value}
      </motion.div>
      <Handle type="source" position={Position.Bottom} />
    </>
  )
} 