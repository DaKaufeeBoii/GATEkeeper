# 🔑 Hashing and Complexity Classes (P, NP, NP-Complete)

**Syllabus:** Hash functions, collision resolution (Chaining, Open addressing: Linear Proving, Quadratic Probing, Double Hashing), Load factor, Complexity classes P, NP, NP-Complete, NP-Hard, Polynomial-time reductions.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Hashing and Collision Resolution

* **Load Factor ($\alpha$):**
  $$\alpha = \frac{n}{m} = \frac{\text{Number of stored keys}}{\text{Number of slots in hash table}}$$
* **Separate Chaining:**
  * Keys hashing to the same slot are stored in a linked list.
  * Successful search time: $\Theta(1 + \alpha/2)$. Unsuccessful search: $\Theta(1 + \alpha)$.
  * Table can store more items than slots ($\alpha$ can be $> 1$).

### Open Addressing Techniques ($\alpha \le 1$ mandatory)
All keys reside directly in table slots; on collision, probe sequence is checked:
1. **Linear Probing:**
   $$h(k, i) = (h'(k) + i) \pmod m \quad \text{for } i = 0, 1, \dots, m-1$$
   * Suffers from **Primary Clustering** (long contiguous blocks of occupied slots build up).
2. **Quadratic Probing:**
   $$h(k, i) = (h'(k) + c_1 i + c_2 i^2) \pmod m$$
   * Eliminates primary clustering; suffers from milder **Secondary Clustering**.
3. **Double Hashing:**
   $$h(k, i) = (h_1(k) + i \cdot h_2(k)) \pmod m$$
   * $h_2(k)$ must be relatively prime to table size $m$ (e.g., $m$ is prime and $h_2(k) = 1 + (k \bmod (m-1))$).
   * Best open-addressing performance; closest to uniform hashing.

---

## 2. Complexity Classes: P, NP, NP-Complete, NP-Hard

```
                    ┌─────────────────────────┐
                    │         NP-Hard         │
                    │   ┌─────────────────┐   │
                    │   │   NP-Complete   │   │
                    │   │                 │   │
                    └───┼─────────────────┼───┘
                        │       NP        │
                        │   ┌─────────┐   │
                        │   │    P    │   │
                        │   └─────────┘   │
                        └─────────────────┘
                        (Assuming P != NP)
```

* **Class P (Polynomial Time):** Decision problems that can be **solved** by a Deterministic Turing Machine in polynomial time $O(n^k)$.
* **Class NP (Nondeterministic Polynomial Time):** Decision problems whose candidate solution can be **verified** by a Deterministic Turing Machine in polynomial time. (Equivalently, solvable by a Non-deterministic Turing Machine in polynomial time).
  * Clearly: $P \subseteq NP$.
* **NP-Hard:** A problem $X$ is NP-Hard if every problem $Y \in NP$ is polynomial-time reducible to $X$ ($Y \le_P X$). Problem $X$ does NOT need to be in NP (can even be undecidable, like the Halting Problem).
* **NP-Complete (NPC):** A problem $X$ is NP-Complete if:
  1. $X \in NP$, and
  2. $X$ is NP-Hard.

### Canonical NP-Complete Problems (Memorize for GATE)
* Circuit-SAT, Boolean 3-SAT (Cook-Levin Theorem)
* Vertex Cover Problem, Independent Set, Clique Problem
* Hamiltonian Cycle, Traveling Salesperson Problem (Decision version)
* Subset Sum, 0/1 Knapsack (Decision version), Set Cover, Graph 3-Colorability

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [P and NP, NP-Hard, NP-Complete](https://www.youtube.com/watch?v=e2cF8a5aAhE)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow P vs NP](https://gateoverflow.in/questions/algorithms/np-completeness)
* 📚 **Standard Book:** CLRS, *Introduction to Algorithms*, Chapters 11 & 34.
