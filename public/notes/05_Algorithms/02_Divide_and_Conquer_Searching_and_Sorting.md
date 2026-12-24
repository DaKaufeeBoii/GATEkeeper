# 🔄 Divide-and-Conquer, Searching, and Sorting

**Syllabus:** Divide-and-conquer strategy, Binary Search, Comparison sorts (Bubble, Selection, Insertion, Merge, Quick, Heap sort), Linear-time non-comparison sorts (Counting, Radix sort), Stability, In-place property, Lower bound for comparison sorting.  
**GATE Weightage:** 2 – 3 Marks.

---

## 1. Sorting Algorithms Comparison Matrix

| Algorithm | Best Case | Average Case | Worst Case | Space Complexity | In-Place? | Stable? | Key Characteristics |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | **Yes** | $O(n)$ best case with swapped flag |
| **Insertion Sort** | **$O(n)$** | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | **Yes** | Optimal for small or nearly sorted arrays |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | No | **Minimum number of swaps ($O(n)$)** |
| **Merge Sort** | $O(n \log n)$| $O(n \log n)$| $O(n \log n)$| $O(n)$ | No | **Yes** | Divide and conquer; predictable performance |
| **Quick Sort** | $O(n \log n)$| $O(n \log n)$| **$O(n^2)$** | $O(\log n)$ | Yes | No | Partitioning around pivot; cache-friendly |
| **Heap Sort** | $O(n \log n)$| $O(n \log n)$| $O(n \log n)$| $O(1)$ | Yes | No | Constant extra space; poor cache locality |
| **Counting Sort** | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | $O(k)$ | No | **Yes** | Non-comparison; linear when $k = O(n)$ |
| **Radix Sort** | $O(d(n + k))$| $O(d(n + k))$| $O(d(n + k))$| $O(n + k)$ | No | **Yes** | Uses stable sort on each of $d$ digits |

---

## 2. Theoretical Lower Bounds

* **Comparison-Based Sorting Lower Bound:**
  Any comparison-based sorting algorithm requires at least $\Omega(n \log n)$ comparisons in the worst case.
  * *Proof via Decision Tree:*
    - An array of $n$ elements has $n!$ possible permutations.
    - A binary decision tree of height $h$ has at most $2^h$ leaves.
    - To distinguish among all $n!$ permutations:
      $$2^h \ge n! \implies h \ge \log_2(n!) = \sum_{i=1}^n \log_2 i = \Omega(n \log n)$$

---

## 3. Quick Sort Nuances

* **Partitioning Step (Lomuto vs Hoare):**
  Takes $O(n)$ time to place pivot in its final sorted position.
* **Worst Case:** Occurs when the pivot chosen is always an extreme element (smallest or largest):
  $$T(n) = T(n - 1) + O(n) \implies O(n^2)$$
  *(Happens in standard Quick Sort when array is already sorted in ascending or descending order!)*
* **Randomized Quick Sort:** Choosing pivot uniformly at random guarantees expected running time of $O(n \log n)$ for any input array.

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [Sorting Algorithms Playlist](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Sorting](https://gateoverflow.in/questions/algorithms/sorting)
* 📚 **Standard Book:** CLRS, *Introduction to Algorithms*, Chapters 7, 8 & 9.
