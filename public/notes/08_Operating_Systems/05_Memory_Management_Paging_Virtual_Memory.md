# 💾 Memory Management, Paging, and Virtual Memory

**Syllabus:** Contiguous memory allocation, Paging, Page table structure, Multi-level paging, Inverted page table, Translation Lookaside Buffer (TLB), Effective Memory Access Time (EMAT), Virtual memory, Demand paging, Page replacement algorithms (FIFO, Belady's anomaly, Optimal, LRU, Clock), Thrashing.  
**GATE Weightage:** 3 – 5 Marks (Guaranteed High-Yield Numerical Area).

---

## 1. Paging & Address Translation Architecture

Paging eliminates external fragmentation by partitioning logical memory into fixed-size **Pages** and physical memory into identical-size **Frames**:
$$\text{Page Size} = \text{Frame Size} = 2^p \text{ bytes}$$

Let:
* Logical Address Space (LAS) $= 2^v$ bytes $\implies$ Virtual Address width $= v$ bits.
* Physical Address Space (PAS) $= 2^m$ bytes $\implies$ Physical Address width $= m$ bits.

```
Virtual Address (v bits):
┌──────────────────────────────────────┬─────────────────────────────────────┐
│          Page Number (p_num)         │          Page Offset (d)            │
│                 v - p                │                 p                   │
└──────────────────────────────────────┴─────────────────────────────────────┘

Physical Address (m bits):
┌──────────────────────────────────────┬─────────────────────────────────────┐
│          Frame Number (f_num)        │          Frame Offset (d)           │
│                 m - p                │                 p                   │
└──────────────────────────────────────┴─────────────────────────────────────┘
```

* **Number of Pages in LAS:** $2^{v - p}$
* **Number of Frames in PAS:** $2^{m - p}$
* **Page Table Size (Single Level):**
  $$\text{Page Table Size} = (\text{Number of Pages}) \times (\text{Page Table Entry Size}) = 2^{v - p} \times e \text{ bytes}$$

---

## 2. Multi-Level Paging

When the single-level page table itself is too large to fit contiguously into a single frame, it is paged hierarchically:
* **Capacity of a Frame in Page Table Entries:**
  $$\text{Entries per Frame} = \frac{\text{Page Size}}{\text{Page Table Entry Size}} = \frac{2^p}{e} = 2^k$$
* Each indexing level in the virtual address consumes $k$ bits!
* **Virtual Address with 2-Level Paging:**
  $$v = p_1 + p_2 + d \quad (\text{where } p_2 = k, \; d = p, \; p_1 = v - k - p)$$

---

## 3. Translation Lookaside Buffer (TLB) & EMAT

A TLB is a fast associative hardware cache storing recent $(\text{Page Number} \to \text{Frame Number})$ translations.

Let:
* $h$ = TLB hit ratio.
* $t_{\text{tlb}}$ = TLB search time.
* $m$ = Main memory access time.
* $k$ = Number of levels of paging.

### EMAT Formula
$$\text{EMAT} = h \cdot (t_{\text{tlb}} + m) + (1 - h) \cdot (t_{\text{tlb}} + (k + 1) \cdot m)$$
*(On a TLB miss, we must access all $k$ page table levels in memory, plus 1 final memory access for the actual data byte)*.

---

## 4. Page Replacement Algorithms & Belady's Anomaly

1. **First-In First-Out (FIFO):** Replaces the oldest page loaded.
   * **Belady's Anomaly:** For certain page reference strings, increasing the number of allocated page frames causes an **increase in page faults**! (Stack-based algorithms like LRU and Optimal are strictly immune).
2. **Optimal Page Replacement (OPT / Clairvoyant):** Replaces the page that will not be used for the longest period of time in the future.
   * Lowest possible page fault rate; used as a theoretical benchmark.
3. **Least Recently Used (LRU):** Replaces the page that has not been referenced for the longest time in the past.
   * Implementation requires timestamp counters or hardware stack ($O(1)$ updates).

---

## 5. Thrashing

* **Thrashing:** Occurs when a computer's virtual memory subsystem is in a constant state of paging (swapping pages in and out of secondary storage), spending far more time servicing page faults than executing user instructions.
* **Working Set Model:** Working set $W(t, \Delta)$ is the set of pages referenced by a process during the most recent window of $\Delta$ time units.
  * If $\sum |W_i| > \text{Total Available Frames}$, thrashing occurs. OS must suspend/swap out one or more processes.

---

## 🔗 Curated Online Resources
* 📺 **Vishvadeep Gothi:** [Paging & Multi-Level Paging Masterclass](https://www.youtube.com/results?search_query=vishvadeep+gothi+paging)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Paging & Virtual Memory](https://gateoverflow.in/questions/operating-system/virtual-memory)
* 📚 **Standard Book:** Silberschatz & Galvin, *Operating System Concepts*, Chapters 9 & 10.
