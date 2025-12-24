"use client"

import { QueueVisualizer } from "@/components/visualizer/queue/queue-visualizer"
// import Content from "./queue.mdx"

function Content() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">What is a Queue?</h2>
      <p>
        A <strong>Queue</strong> is a linear data structure that follows the <strong>FIFO (First-In, First-Out)</strong> principle. It can be compared to a queue of people at a counter: the person who arrives first is served first.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Enqueue:</strong> Adding an element to the rear/back of the queue.</li>
        <li><strong>Dequeue:</strong> Removing the front element from the queue.</li>
        <li><strong>Front/Rear:</strong> Pointers to the first and last elements respectively.</li>
      </ul>
      <p>
        Queues are essential in operating systems for process scheduling, in networks for buffering packets, and in breadth-first search (BFS) algorithms.
      </p>
    </div>
  )
}

export default function QueuePage() {
  return <QueueVisualizer content={<Content />} />
} 