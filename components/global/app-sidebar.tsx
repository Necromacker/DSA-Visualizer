"use client"

import { Binary, Home, Database, BrainCircuit, TreePine, List, SquareStack, SquareChevronLeft, Equal, MessageSquare, X, Hash, ArrowRightLeft, Share2, Calculator, ArrowDownRight, Zap, Shuffle, Maximize2, GitCompare, TableProperties, Scale, Split, DatabaseZap, CaseSensitive, SortAsc, type LucideIcon } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { NavMain } from "@/components/navigation/nav-main"
import { NavProjects } from "@/components/navigation/nav-projects"
import { NavUser } from "@/components/navigation/nav-user"

const navItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
]

interface Project {
  name: string
  url: string
  icon: LucideIcon
  description: string
  items?: { name: string; url: string }[]
}

const unit1: Project[] = [
  {
    name: "Linked List",
    url: "/visualizer/linked-list",
    icon: List,
    description: "Linear data structure with elements linked using pointers",
  },
  {
    name: "Stack",
    url: "/visualizer/stack",
    icon: SquareStack,
    description: "LIFO data structure with push and pop operations",
  },
  {
    name: "Queue",
    url: "/visualizer/queue",
    icon: SquareChevronLeft,
    description: "FIFO data structure with enqueue and dequeue operations",
  },
  {
    name: "Binary Search Tree",
    url: "/visualizer/binary-tree",
    icon: Binary,
    description: "Basic binary tree with BST properties",
  },
  {
    name: "Infix to Postfix",
    url: "/visualizer/stack-applications",
    icon: Equal,
    description: "Convert infix expressions to postfix notation using a stack",
  },
  {
    name: "Huffman Coding",
    url: "/visualizer/huffman",
    icon: Hash,
    description: "Data compression technique using variable-length prefix codes",
  },
  {
    name: "Trees - Basics",
    url: "/visualizer/trees/basics",
    icon: TreePine,
    description: "Fundamental concepts of trees",
  },
  {
    name: "Trees - Types",
    url: "/visualizer/trees/types",
    icon: Binary,
    description: "Classification of trees",
  },
]

const unit2: Project[] = [
  {
    name: "Graph Basics",
    url: "/visualizer/graphs/basics",
    icon: Share2,
    description: "Vertices, edges, and graph types",
  },
  {
    name: "Graph Representations",
    url: "/visualizer/graphs/representations",
    icon: Database,
    description: "Adjacency matrix and list",
  },
  {
    name: "Graph Traversal",
    url: "/visualizer/graphs/traversal",
    icon: List,
    description: "BFS and DFS searches",
  },
  {
    name: "MST Algorithms",
    url: "/visualizer/graphs/mst",
    icon: Calculator,
    description: "Prim's and Kruskal's algorithms",
  },
  {
    name: "Dijkstra's Algorithm",
    url: "/visualizer/dijkstra",
    icon: ArrowRightLeft,
    description: "Shortest path algorithm",
  },
]

const unit3: Project[] = [
  {
    name: "Hashing Basics",
    url: "/visualizer/hashing/basics",
    icon: Hash,
    description: "Core concepts and hash functions",
  },
  {
    name: "Linear Probing",
    url: "/visualizer/hashing/linear-probing",
    icon: ArrowDownRight,
    description: "Linear search for empty slots",
  },
  {
    name: "Quadratic Probing",
    url: "/visualizer/hashing/quadratic-probing",
    icon: Zap,
    description: "Quadratic jump patterns",
  },
  {
    name: "Double Hashing",
    url: "/visualizer/hashing/double-hashing",
    icon: Shuffle,
    description: "Secondary hash for jump size",
  },
  {
    name: "Chaining",
    url: "/visualizer/hashing/chaining",
    icon: List,
    description: "Linked list collision resolution",
  },
  {
    name: "Rehashing",
    url: "/visualizer/hashing/rehashing",
    icon: Maximize2,
    description: "Dynamic table resizing",
  },
  {
    name: "Open vs Closed",
    url: "/visualizer/hashing/comparison",
    icon: GitCompare,
    description: "Technique comparison",
  },
]
const unit4: Project[] = [
  {
    name: "Symbol Table",
    url: "/visualizer/search-trees/symbol-table",
    icon: TableProperties,
    description: "Compiler symbol table with scope management",
  },
  {
    name: "AVL Tree",
    url: "/visualizer/search-trees/avl",
    icon: Scale,
    description: "Self-balancing binary search trees",
  },
  {
    name: "B-Tree",
    url: "/visualizer/search-trees/b-tree",
    icon: Split,
    description: "Multi-way balanced search trees",
  },
  {
    name: "B+ Tree",
    url: "/visualizer/search-trees/b-plus-tree",
    icon: DatabaseZap,
    description: "B-trees optimized for database indexing",
  },
  {
    name: "Trie Tree",
    url: "/visualizer/search-trees/trie",
    icon: CaseSensitive,
    description: "Prefix trees for efficient string search",
  },
  {
    name: "Heap Sort",
    url: "/visualizer/search-trees/heap",
    icon: SortAsc,
    description: "Comparison-based sorting using heaps",
  },
]
const unit5: Project[] = []

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="px-6 py-4 border-b flex items-center gap-2">
          <BrainCircuit className="h-6 w-6" />
          <h1 className="text-sm font-semibold">DSA Visualizer</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
        <NavProjects
          title="Unit 1 (Trees)"
          projects={unit1}
        />
        <NavProjects
          title="Unit 2 (Graphs)"
          projects={unit2}
        />
        <NavProjects
          title="Unit 3 (Hashing)"
          projects={unit3}
        />
        <NavProjects
          title="Unit 4 (Search Trees)"
          projects={unit4}
        />
        <NavProjects
          title="Unit 5 (FILE ORGANIZATION)"
          projects={unit5}
        />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
} 