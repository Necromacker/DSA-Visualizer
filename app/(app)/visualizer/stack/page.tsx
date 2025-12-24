"use client"

import { StackVisualizer } from "@/components/visualizer/stack/stack-visualizer"
// import Content from "./stack.mdx"

function Content() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">What is a Stack?</h2>
      <p>
        A <strong>Stack</strong> is a linear data structure that follows the <strong>LIFO (Last-In, First-Out)</strong> principle. It can be thought of as a stack of plates: the last plate placed on top is the first one to be removed.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Push:</strong> Adding an element to the top of the stack.</li>
        <li><strong>Pop:</strong> Removing the topmost element from the stack.</li>
        <li><strong>Peek:</strong> Viewing the topmost element without removing it.</li>
      </ul>
      <p>
        Stacks are used in many algorithms, such as expression evaluation, backtracking, and managing function calls (the call stack).
      </p>
    </div>
  )
}

export default function StackPage() {
  return <StackVisualizer content={<Content />} />
} 