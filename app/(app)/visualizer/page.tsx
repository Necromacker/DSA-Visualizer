import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BrainCircuit, Binary, TreePine, Box, List, ArrowLeftRight, Calculator, MessageSquare, Hash, ArrowRightLeft, Share2, ArrowDownRight, Zap, Shuffle, Maximize2, GitCompare, TableProperties, Scale, Split, DatabaseZap, CaseSensitive, SortAsc } from "lucide-react"
import Link from "next/link"

const units = [
  {
    title: "Unit 1 (Trees)",
    items: [
      {
        name: "Linked List",
        description: "Dynamic data structure with nodes connected through references.",
        href: "/visualizer/linked-list",
        icon: List,
      },
      {
        name: "Stack",
        description: "LIFO data structure supporting push and pop operations.",
        href: "/visualizer/stack",
        icon: ArrowLeftRight,
      },
      {
        name: "Queue",
        description: "FIFO data structure for managing ordered elements.",
        href: "/visualizer/queue",
        icon: ArrowLeftRight,
      },
      {
        name: "Binary Search Tree",
        description: "A binary tree that maintains sorted data.",
        href: "/visualizer/binary-tree",
        icon: Binary,
      },
      {
        name: "Infix to Postfix",
        description: "Convert infix expressions to postfix notation using stacks.",
        href: "/visualizer/stack-applications",
        icon: Calculator,
      },
      {
        name: "Huffman Coding",
        description: "Data compression technique using variable-length prefix codes.",
        href: "/visualizer/huffman",
        icon: Hash,
      },
      {
        name: "Tree Basics",
        description: "Learn about roots, nodes, levels, and height.",
        href: "/visualizer/trees/basics",
        icon: TreePine,
      },
      {
        name: "Types of Trees",
        description: "Explore different tree structures like full, perfect, and complete.",
        href: "/visualizer/trees/types",
        icon: BrainCircuit,
      },
    ]
  },
  {
    title: "Unit 2 (Graphs)",
    items: [
      {
        name: "Graph Basics",
        description: "Learn about vertices, edges, and directed/undirected graphs.",
        href: "/visualizer/graphs/basics",
        icon: Share2,
      },
      {
        name: "Graph Representations",
        description: "Adjacency matrix and adjacency list representations.",
        href: "/visualizer/graphs/representations",
        icon: Box,
      },
      {
        name: "Graph Traversal",
        description: "Breadth-First Search (BFS) and Depth-First Search (DFS).",
        href: "/visualizer/graphs/traversal",
        icon: List,
      },
      {
        name: "Minimum Spanning Tree",
        description: "Prim's and Kruskal's algorithms for MST.",
        href: "/visualizer/graphs/mst",
        icon: Calculator,
      },
      {
        name: "Dijkstra's Algorithm",
        description: "Find the shortest path in a weighted graph.",
        href: "/visualizer/dijkstra",
        icon: ArrowRightLeft,
      },
    ]
  },
  {
    title: "Unit 3 (Hashing)",
    items: [
      {
        name: "Hashing Basics",
        description: "Core concepts of hashing, hash functions, and bucket mapping.",
        href: "/visualizer/hashing/basics",
        icon: Hash,
      },
      {
        name: "Linear Probing",
        description: "Closed hashing using linear search for the next empty slot.",
        href: "/visualizer/hashing/linear-probing",
        icon: ArrowDownRight,
      },
      {
        name: "Quadratic Probing",
        description: "Closed hashing using quadratic patterns to find slots.",
        href: "/visualizer/hashing/quadratic-probing",
        icon: Zap,
      },
      {
        name: "Double Hashing",
        description: "Closed hashing using a second hash function for probing.",
        href: "/visualizer/hashing/double-hashing",
        icon: Shuffle,
      },
      {
        name: "Chaining",
        description: "Open hashing visualization using linked list buckets.",
        href: "/visualizer/hashing/chaining",
        icon: List,
      },
      {
        name: "Rehashing",
        description: "Dynamic resizing and load factor management.",
        href: "/visualizer/hashing/rehashing",
        icon: Maximize2,
      },
      {
        name: "Open vs Closed",
        description: "Comparative visual analysis of hashing techniques.",
        href: "/visualizer/hashing/comparison",
        icon: GitCompare,
      },
    ]
  },
  {
    title: "Unit 4 (Search Trees)",
    items: [
      {
        name: "Symbol Table",
        description: "Visualizing identifier storage and scope in compilers.",
        href: "/visualizer/search-trees/symbol-table",
        icon: TableProperties,
      },
      {
        name: "AVL Tree",
        description: "Interactive self-balancing binary search tree.",
        href: "/visualizer/search-trees/avl",
        icon: Scale,
      },
      {
        name: "B-Tree",
        description: "Multi-way search tree with node splitting and promotion.",
        href: "/visualizer/search-trees/b-tree",
        icon: Split,
      },
      {
        name: "B+ Tree",
        description: "Linked leaf index for database efficiency.",
        href: "/visualizer/search-trees/b-plus-tree",
        icon: DatabaseZap,
      },
      {
        name: "Trie Tree",
        description: "Prefix tree for dictionary and autocomplete features.",
        href: "/visualizer/search-trees/trie",
        icon: CaseSensitive,
      },
      {
        name: "Heap Sort",
        description: "Visualizing heap construction and sorting.",
        href: "/visualizer/search-trees/heap",
        icon: SortAsc,
      },
    ]
  },
  {
    title: "Unit 5 (FILE ORGANIZATION)",
    items: []
  },
]

export default function HomePage() {
  return (
    <div className="container py-8 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center mb-12">
        <div className="flex items-center gap-3 mb-6">
          <BrainCircuit className="h-10 w-10" />
          <h1 className="text-3xl font-bold tracking-tight">DSA Visualizer</h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Interactive visualizations organized by course units to help you understand data structures and algorithms.
        </p>
      </div>

      <div className="space-y-12">
        {units.map((unit) => (
          <section key={unit.title}>
            <h2 className="text-2xl font-semibold mb-6">{unit.title}</h2>
            {unit.items.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {unit.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link key={item.href} href={item.href}>
                      <Card className="h-full hover:bg-muted/50 transition-colors">
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Icon className="h-6 w-6" />
                            <CardTitle>{item.name}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-base">{item.description}</CardDescription>
                        </CardContent>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            ) : (
              <p className="text-muted-foreground italic">Modules coming soon...</p>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}