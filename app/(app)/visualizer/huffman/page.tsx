"use client"

import { HuffmanVisualizer } from "@/components/visualizer/huffman/huffman-visualizer"

function Content() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">What is Huffman Coding?</h2>
      <p>
        <strong>Huffman Coding</strong> is a popular algorithm used for <strong>lossless data compression</strong>. It works by assigning variable-length binary codes to characters based on their frequencies of occurrence in the input data.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Frequent characters</strong> get shorter codes.</li>
        <li><strong>Infrequent characters</strong> get longer codes.</li>
      </ul>
      <h3 className="text-xl font-semibold mt-4">Key Steps:</h3>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Count the frequency of each character.</li>
        <li>Build a <strong>Huffman Tree</strong> by greedily merging the two least frequent nodes.</li>
        <li>Assign '0' to left branches and '1' to right branches.</li>
        <li>The path from root to leaf gives the character's unique prefix code.</li>
      </ol>
      <p className="mt-4">
        Since no code is a prefix of another, the data can be uniquely and efficiently decoded.
      </p>
    </div>
  )
}

export default function HuffmanPage() {
  return <HuffmanVisualizer content={<Content />} />
}