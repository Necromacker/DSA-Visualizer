"use client"

import { BinaryTreeVisualizer } from "@/components/visualizer/binary-tree/binary-tree-visualizer"
// import Content from "./binary-tree.mdx"

function Content() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">What is a Binary Search Tree (BST)?</h2>
      <p>
        A <strong>Binary Search Tree</strong> is a node-based binary tree data structure which has the following properties:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>The <strong>left subtree</strong> of a node contains only nodes with keys less than the node's key.</li>
        <li>The <strong>right subtree</strong> of a node contains only nodes with keys greater than the node's key.</li>
        <li>The left and right subtree each must also be a binary search tree.</li>
      </ul>
      <p>
        BSTs provide efficient searching, insertion, and deletion operations (typically logarithmic time), making them fundamental in database indexing and searching applications.
      </p>
    </div>
  )
}

export default function BinaryTreePage() {
  return <BinaryTreeVisualizer content={<Content />} />
}