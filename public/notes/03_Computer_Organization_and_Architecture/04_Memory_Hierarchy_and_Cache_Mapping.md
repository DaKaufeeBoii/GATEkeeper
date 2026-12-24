# 💾 Memory Hierarchy and Cache Mapping

**Syllabus:** Locality of reference, memory hierarchy, cache memory mapping techniques (direct, associative, set-associative), cache replacement policies, cache write policies, cache miss classification (3 Cs), effective memory access time (EMAT).  
**GATE Weightage:** 3 – 5 Marks (Guaranteed High-Yield Numeric Topic).

---

## 1. Locality of Reference & Memory Hierarchy

* **Temporal Locality:** Memory locations accessed recently are likely to be accessed again in the near future (e.g., loops, counter variables, subroutines).
* **Spatial Locality:** Memory locations adjacent to the currently accessed location are likely to be accessed soon (e.g., sequential instruction execution, array traversal).

---

## 2. Cache Mapping Techniques

Let:
* Main Memory Capacity $= 2^m$ bytes $\implies$ Physical Address $= m$ bits.
* Cache Capacity $= 2^C$ bytes.
* Block / Line Size $= 2^b$ bytes $\implies$ Word / Block Offset $= b$ bits.
* Number of Cache Lines $N = \frac{2^C}{2^b} = 2^{C - b}$.

### A. Direct Mapped Cache
Each main memory block maps to exactly **one specific cache line**:
$$\text{Line Number} = (\text{Block Number}) \pmod N$$
```
Address Split (m bits):
┌───────────────────────────┬──────────────────────┬───────────────────────┐
│         Tag Bits          │   Line Number Bits   │   Word Offset Bits    │
│       m - (C - b) - b     │       (C - b)        │           b           │
└───────────────────────────┴──────────────────────┴───────────────────────┘
```
* **Pros:** Simplest hardware, fastest hit detection (only 1 comparator needed).
* **Cons:** Highest conflict misses (two active blocks mapping to the same line thrash each other).

### B. Fully Associative Cache
A main memory block can reside in **any arbitrary cache line**:
```
Address Split (m bits):
┌──────────────────────────────────────────────────┬───────────────────────┐
│                    Tag Bits                      │   Word Offset Bits    │
│                     m - b                        │           b           │
└──────────────────────────────────────────────────┴───────────────────────┘
```
* **Pros:** Zero conflict misses; optimal cache line utilization.
* **Cons:** Expensive hardware; requires $N$ simultaneous comparators to search all lines in parallel.

### C. $P$-Way Set Associative Cache
Cache is partitioned into sets, each containing $P$ lines. A memory block maps to a specific set, but can reside in **any line within that set**:
$$\text{Number of Sets } S = \frac{N}{P} = \frac{2^{C - b}}{P} = 2^s$$
$$\text{Set Index} = (\text{Block Number}) \pmod S$$
```
Address Split (m bits):
┌───────────────────────────┬──────────────────────┬───────────────────────┐
│         Tag Bits          │    Set Index Bits    │   Word Offset Bits    │
│         m - s - b         │          s           │           b           │
└───────────────────────────┴──────────────────────┴───────────────────────┘
```
* Requires **$P$ comparators** running in parallel, each comparing Tag of width $(m - s - b)$ bits.

### Total Cache Hardware Overhead Calculation
$$\text{Total Cache Memory} = \text{Data Store} + \text{Tag Directory Store}$$
$$\text{Tag Directory} = (\text{Number of Lines}) \times [\text{Tag bits} + \text{Valid bit} + \text{Dirty bit} + \text{LRU bits}]$$
*(For $P$-way set associative, LRU bits required per set $= \lceil \log_2(P!) \rceil$ or $P-1$ pseudo-LRU bits)*

---

## 3. Cache Write Policies

| Scenario | Write Policy | Description |
| :--- | :--- | :--- |
| **Write Hit** | **Write-Through** | Data written simultaneously to both Cache and Main Memory. Memory is always consistent, but slower (buffered with write buffers). |
| | **Write-Back** | Data written only to Cache. Block written to Main Memory only when evicted. Requires a **Dirty Bit** per line. |
| **Write Miss** | **Write-Allocate** | Bring missed block into Cache, then perform write. (Standard companion for Write-Back). |
| | **No-Write-Allocate**| Write directly to Main Memory; do not load block into Cache. (Standard companion for Write-Through). |

---

## 4. Effective Memory Access Time (EMAT)

### Case 1: Hierarchical Access (L1 checked first; on miss, access L2/Main Memory)
$$\text{EMAT} = T_1 + (1 - h_1) \cdot T_m$$
* For Two-Level Cache:
  $$\text{EMAT} = T_1 + (1 - h_1) [ T_2 + (1 - h_2) \cdot T_m ]$$

### Case 2: Simultaneous Access (Cache and Memory accessed in parallel)
$$\text{EMAT} = h \cdot T_c + (1 - h) \cdot T_m$$

---

## 🔗 Curated Online Resources
* 📺 **Vishvadeep Gothi:** [Complete Cache Mapping Masterclass](https://www.youtube.com/results?search_query=vishvadeep+gothi+cache+memory)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Cache Memory PYQs](https://gateoverflow.in/questions/computer-organization/cache-memory)
* 📚 **Standard Book:** Carl Hamacher, *Computer Organization*, Chapter 5.
