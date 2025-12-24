"use client"

import { LinkedListVisualizer } from "@/components/visualizer/linked-list/linked-list-visualizer"
// import Content from "./linked-list.mdx"

function Content() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">What is a Linked List?</h2>
      <p>
        A <strong>Linked List</strong> is a linear data structure where elements, called nodes, are not stored at contiguous memory locations. Instead, each node consists of two parts:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Data:</strong> The value stored in the node.</li>
        <li><strong>Next:</strong> A pointer/reference to the next node in the sequence.</li>
      </ul>
      <p>
        Common types include <strong>Singly Linked Lists</strong> (one-way), <strong>Doubly Linked Lists</strong> (two-way), and <strong>Circular Linked Lists</strong> (last node points back to the first).
      </p>
    </div>
  )
}

export default function LinkedListPage() {
  return <LinkedListVisualizer content={<Content />} />
} 