# 🌐 Graph Algorithms: MST, Shortest Paths, and Traversals

**Syllabus:** Topological sorting, Minimum Spanning Trees (Kruskal's, Prim's), Single-Source Shortest Paths (Dijkstra's, Bellman-Ford), All-Pairs Shortest Paths (Floyd-Warshall).  
**GATE Weightage:** 3 – 5 Marks (Guaranteed High-Yield Numerical Area).

---

## 1. Topological Sorting (DAGs only)

A linear ordering of vertices such that for every directed edge $(u, v)$, $u$ comes before $v$.
* Valid if and only if the graph is a **Directed Acyclic Graph (DAG)**.
* **Algorithms:**
  1. **Kahn's Algorithm (BFS based):** Continuously enqueue vertices with in-degree 0; remove and decrement neighbors' in-degrees. ($O(V + E)$).
  2. **DFS Finish Time:** Order vertices in reverse order of DFS completion/finish times. ($O(V + E)$).

---

## 2. Minimum Spanning Trees (MST)

For a connected, undirected weighted graph $G = (V, E)$, an MST is a spanning tree with minimum total edge weight.

| Algorithm | Design Strategy | Primary Data Structure | Time Complexity | Preferred Graph Type |
| :--- | :--- | :--- | :---: | :--- |
| **Kruskal's Algorithm** | Edge-centric: Sort all edges globally, add if no cycle | **Disjoint Set Union (DSU / Union-Find)** | **$O(E \log E)$** or $O(E \log V)$ | **Sparse Graphs** ($E \ll V^2$) |
| **Prim's Algorithm** | Vertex-centric: Grow tree from root by picking min cut edge | **Min-Priority Queue / Binary Heap** | **$O((V + E) \log V)$** (or $O(V^2)$ with matrix) | **Dense Graphs** ($E \approx V^2$) |

### Key Theorems on MST
* **Cut Property:** For any cut $(S, V \setminus S)$, the edge with the minimum weight crossing the cut belongs to the MST.
* **Cycle Property:** For any cycle in the graph, the edge with the strictly maximum weight cannot belong to any MST.
* **Uniqueness:** If all edge weights in $G$ are distinct, the graph has a **strictly unique MST**.

---

## 3. Shortest Path Algorithms Comparison

| Algorithm | Type | Handles Negative Edges? | Detects Negative Cycles? | Time Complexity | Standard Data Structure |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **BFS** | Single-Source (Unweighted) | No | No | $O(V + E)$ | Queue |
| **Dijkstra's** | Single-Source (Non-negative weights) | **NO** | No | **$O((V + E) \log V)$** | Min-Heap / Fibonacci Heap |
| **Bellman-Ford** | Single-Source (Arbitrary weights) | **YES** | **YES** | **$O(V \cdot E)$** | Array relaxation ($V-1$ iterations) |
| **Floyd-Warshall**| All-Pairs Shortest Paths | **YES** | **YES** (if $d[i][i] < 0$) | **$O(V^3)$** | 2D Adjacency Matrix DP |

### Dijkstra Failure with Negative Weights (Crucial GATE Concept)
Dijkstra's greedy choice assumes that once a vertex is marked "visited" and extracted from the priority queue, its shortest distance is finalized. A negative weight edge encountered later can invalidate this assumption, leading to incorrect shortest paths.

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [Graph Algorithms - Dijkstra, Bellman-Ford, Kruskal, Prim](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Graph Algorithms](https://gateoverflow.in/questions/algorithms/graph-algorithms)
* 📚 **Standard Book:** CLRS, *Introduction to Algorithms*, Chapters 23, 24 & 25.
