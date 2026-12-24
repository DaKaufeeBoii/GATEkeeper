# 💡 Greedy Algorithms and Dynamic Programming

**Syllabus:** Greedy choice property, Fractional Knapsack, Activity Selection, Huffman Coding, Dynamic Programming, Optimal Substructure, Overlapping Subproblems, 0/1 Knapsack, Matrix Chain Multiplication, Longest Common Subsequence (LCS).  
**GATE Weightage:** 2 – 4 Marks.

---

## 1. Greedy Paradigm vs Dynamic Programming

| Feature | Greedy Approach | Dynamic Programming (DP) |
| :--- | :--- | :--- |
| **Choice Strategy** | Makes locally optimal choice at each step without reconsidering. | Considers all possible choices and builds solution bottom-up or memoized. |
| **Subproblem Overlap**| Subproblems may or may not overlap. | Subproblems **must overlap heavily**. |
| **Backtracking** | Never backtracks or changes earlier choices. | Implicitly explores and balances choices across subproblems. |
| **Correctness Guarantee**| Requires rigorous proof (exchange argument/matroid theory). | Guaranteed optimal by Bellman's Principle of Optimality. |

---

## 2. Classic Greedy Algorithms

* **Fractional Knapsack ($O(n \log n)$):**
  Sort items by value-to-weight ratio $v_i / w_i$ in descending order. Take as much of the highest ratio item as possible. Gives globally optimal solution.
* **Activity Selection / Interval Scheduling ($O(n \log n)$):**
  Sort activities by their **finish times $f_i$** in ascending order. Pick activity $1$; for each subsequent activity, select it if its start time $s_i \ge$ finish time of previously selected activity.
* **Huffman Coding ($O(n \log n)$):**
  * Generates optimal prefix codes using a Min-Priority Queue.
  * Continuously merges two lowest-frequency trees into a new parent tree whose frequency is the sum.
  * Tree has $n$ leaf nodes and $n - 1$ internal nodes (Total nodes $= 2n - 1$).
  * Expected code length $L = \sum p_i \cdot \text{length}(c_i)$.

---

## 3. High-Yield Dynamic Programming Recurrences

### 1. 0/1 Knapsack Problem
Let $V[i, w]$ be the maximum value obtained from a subset of the first $i$ items with weight capacity $w$:
$$V[i, w] = \begin{cases} V[i - 1, w] & \text{if } w_i > w \\ \max(V[i - 1, w], \; v_i + V[i - 1, w - w_i]) & \text{if } w_i \le w \end{cases}$$
* Time Complexity: $O(n \cdot W)$ *(Pseudo-polynomial time)*. Space Complexity: $O(n \cdot W)$ or $O(W)$ using 1D rolling array.

### 2. Matrix Chain Multiplication
Multiplying $n$ matrices $A_1 \times A_2 \times \dots \times A_n$ where $A_i$ has dimension $p_{i-1} \times p_i$:
Let $m[i, j]$ be the minimum scalar multiplications to compute $A_i \dots A_j$:
$$m[i, j] = \begin{cases} 0 & \text{if } i = j \\ \min_{i \le k < j} \{ m[i, k] + m[k+1, j] + p_{i-1} p_k p_j \} & \text{if } i < j \end{cases}$$
* Time Complexity: $O(n^3)$. Space Complexity: $O(n^2)$.
* Number of possible parenthesizations of $n$ matrices is given by Catalan number $C_{n-1} = \frac{1}{n} \binom{2n-2}{n-1}$.

### 3. Longest Common Subsequence (LCS)
For sequences $X[1 \dots m]$ and $Y[1 \dots n]$:
$$c[i, j] = \begin{cases} 0 & \text{if } i = 0 \text{ or } j = 0 \\ c[i - 1, j - 1] + 1 & \text{if } X[i] = Y[j] \\ \max(c[i - 1, j], \; c[i, j - 1]) & \text{if } X[i] \ne Y[j] \end{cases}$$
* Time Complexity: $O(m \cdot n)$.

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [Dynamic Programming & Greedy Masterclasses](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Dynamic Programming](https://gateoverflow.in/questions/algorithms/dynamic-programming)
* 📚 **Standard Book:** CLRS, *Introduction to Algorithms*, Chapters 15 & 16.
