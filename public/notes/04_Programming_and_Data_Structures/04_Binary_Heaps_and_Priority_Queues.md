# ⛰ Binary Heaps and Priority Queues

**Syllabus:** Complete binary trees, Min-Heap, Max-Heap, Array implementation of heaps, Heapify procedure, Build-Heap ($O(n)$ complexity proof), Heapsort, Priority Queue operations.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Heap Structure & Array Mapping

A **Binary Heap** is an array object that can be viewed as a nearly complete binary tree:
* **Complete Binary Tree Property:** All levels are completely filled except possibly the lowest, which is filled sequentially from left to right.
* **Array Indexing (0-indexed):**
  * Root is at index `0`.
  * For node at index `i`:
    $$\text{Left Child} = 2i + 1, \qquad \text{Right Child} = 2i + 2, \qquad \text{Parent} = \left\lfloor \frac{i - 1}{2} \right\rfloor$$
* **Heap Invariant:**
  * **Max-Heap:** $\text{Key}(\text{Parent}) \ge \text{Key}(\text{Child})$ for all nodes. Root holds the **maximum key**.
  * **Min-Heap:** $\text{Key}(\text{Parent}) \le \text{Key}(\text{Child})$ for all nodes. Root holds the **minimum key**.

---

## 2. Heap Operations & Complexities

| Operation | Description | Time Complexity |
| :--- | :--- | :---: |
| **Max-Heapify(A, i)** | Fixes violation at index $i$ by floating value down tree | $O(\log n)$ |
| **Build-Max-Heap(A)** | Transforms unsorted array into valid heap bottom-up | **$O(n)$** |
| **Extract-Max(A)** | Returns root, moves last element to root, calls Heapify | $O(\log n)$ |
| **Insert-Key(A, key)** | Appends to end of array and bubbles up | $O(\log n)$ |
| **Heap-Sort(A)** | Repeatedly extracts max and places at end of array | **$O(n \log n)$** |

### Proof that Build-Heap is $O(n)$ (Frequent GATE Question)
Nodes at height $h$ can take at most $h$ swaps during heapify:
$$\sum_{h=0}^{\lfloor \log_2 n \rfloor} \left\lceil \frac{n}{2^{h+1}} \right\rceil O(h) = O\left( n \sum_{h=0}^\infty \frac{h}{2^h} \right) = O(n \cdot 2) = O(n)$$
*(Building a heap takes linear time, NOT $O(n \log n)$!)*

---

## 3. High-Yield GATE Problem Archetypes

1. **Number of comparisons to find the Minimum in a Max-Heap:**
   * Minimum element must reside in one of the **leaf nodes**.
   * Leaves occupy indices from $\lfloor n/2 \rfloor$ to $n - 1$ ($\approx n/2$ leaves).
   * Finding minimum among $n/2$ unsorted leaves requires **$\frac{n}{2} - 1 = \Theta(n)$ comparisons**.
2. **Finding the $k$-th largest element in an array:**
   * Build Max-Heap of size $n$ and extract max $k$ times: $O(n + k \log n)$.
   * Maintain Min-Heap of size $k$ and stream remaining $(n - k)$ elements: $O(n \log k)$.

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [Heap & HeapSort Complete Tutorial](https://www.youtube.com/watch?v=HqPJF2L5h9U)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Heaps](https://gateoverflow.in/questions/programming-and-ds/heaps)
* 📚 **Standard Book:** CLRS, *Introduction to Algorithms*, Chapter 6.
