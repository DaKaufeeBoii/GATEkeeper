# 🕸 Graph Representations and Traversal Basics

**Syllabus:** Graph representations (Adjacency matrix, Adjacency list), Space complexity, Breadth-First Search (BFS), Depth-First Search (DFS), Connected components, Bipartiteness testing.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Graph Storage Representations Comparison

For graph $G = (V, E)$ with $|V| = V$ and $|E| = E$:

| Feature | Adjacency Matrix | Adjacency List |
| :--- | :---: | :---: |
| **Storage Space** | $\Theta(V^2)$ bits / words | $\Theta(V + E)$ |
| **Check if Edge $(u, v)$ Exists** | **$\Theta(1)$** | $O(\deg(u))$ |
| **Find all Neighbors of $u$** | $\Theta(V)$ | **$\Theta(\deg(u))$** |
| **Best Suited For** | **Dense Graphs** ($E \approx V^2$) | **Sparse Graphs** ($E \ll V^2$) |
| **Degree Computation** | Undirected: Row sum; Directed: Row sum (out-degree), Column sum (in-degree) | Undirected: List length; Directed: Out-degree list length |

---

## 2. Graph Traversals: BFS & DFS

### Breadth-First Search (BFS)
* **Underlying Data Structure:** Queue (FIFO).
* **Traversal Strategy:** Visits vertices in order of increasing distance from source vertex.
* **Time Complexity:**
  * Adjacency List: $O(V + E)$
  * Adjacency Matrix: $O(V^2)$
* **Key Applications:**
  * Finding the **shortest path in unweighted graphs**.
  * Bipartite graph testing (2-coloring).
  * Finding connected components.

### Depth-First Search (DFS)
* **Underlying Data Structure:** Stack (LIFO) or System Call Stack (Recursion).
* **Edge Classification in DFS Forest (Directed Graph):**
  1. **Tree Edge:** Visited for the first time during DFS traversal.
  2. **Back Edge:** Points from descendant to an ancestor in DFS tree.
     * **A directed graph contains a cycle $\iff$ its DFS traversal contains at least one Back Edge.**
  3. **Forward Edge:** Points from ancestor to a descendant (non-tree edge).
  4. **Cross Edge:** Connects vertices where neither is an ancestor of the other.

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [Graph Traversals BFS and DFS](https://www.youtube.com/watch?v=pcKY4hjDrxk)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Graph Traversals](https://gateoverflow.in/questions/programming-and-ds/graphs)
* 📚 **Standard Book:** CLRS, *Introduction to Algorithms*, Chapter 22.
