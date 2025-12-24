"use client"

import { InfixPostfixVisualizer } from "@/components/visualizer/stack-applications/infix-postfix-visualizer"
// import Content from "./stack-applications.mdx"

function Content() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Infix to Postfix Conversion</h2>
      <p>
        <strong>Infix notation</strong> is the common arithmetic notation like <code>A + B</code>. <strong>Postfix notation</strong> (also known as Reverse Polish Notation) places operators after their operands, like <code>A B +</code>.
      </p>
      <p>
        Conversion uses a <strong>Stack</strong> to manage operator precedence:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Operands are added directly to the output.</li>
        <li>Operators are pushed onto the stack if they have higher precedence than the top.</li>
        <li>Lower precedence operators trigger popping of the stack until a lower precedence one is found or it's empty.</li>
        <li>Parentheses are used to group and prioritize sub-expressions.</li>
      </ul>
      <p>
        Postfix is preferred by compilers because it's easier to evaluate as it doesn't require complex rules of precedence or nested parentheses.
      </p>
    </div>
  )
}

export default function StackApplicationsPage() {
  return <InfixPostfixVisualizer content={<Content />} />
} 