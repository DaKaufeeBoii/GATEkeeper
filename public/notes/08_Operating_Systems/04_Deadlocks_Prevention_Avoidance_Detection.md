# 🛑 Deadlocks: Prevention, Avoidance, and Detection

**Syllabus:** Deadlock characterization, Coffman conditions, Resource Allocation Graphs (RAG), Deadlock handling strategies, Deadlock prevention, Deadlock avoidance, Banker's algorithm (Safety and Resource Request), Deadlock detection and recovery.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Coffman Conditions (All 4 must hold simultaneously)

1. **Mutual Exclusion:** At least one non-shareable resource held by a process.
2. **Hold and Wait:** A process is holding at least one resource and waiting to acquire additional resources held by other processes.
3. **No Preemption:** Resources cannot be forcibly preempted from a process; only released voluntarily upon task completion.
4. **Circular Wait:** There exists a closed loop of processes $\{P_0, P_1, \dots, P_n\}$ such that $P_i$ waits for a resource held by $P_{(i+1) \bmod (n+1)}$.

---

## 2. Resource Allocation Graph (RAG) Rules

* **Single-Instance Resources:**
  * **A cycle in the RAG is NECESSARY and SUFFICIENT for deadlock.**
* **Multiple-Instance Resources:**
  * **A cycle is NECESSARY, but NOT SUFFICIENT for deadlock!** (Processes holding requested resources outside the cycle might finish and release resources, breaking the cycle).

---

## 3. Deadlock Handling Strategies Comparison

| Strategy | Principle | Mechanism | Cost / Drawback |
| :--- | :--- | :--- | :--- |
| **Ignorance** | "Ostrich Algorithm" | Ignore the problem entirely. Reboot if stuck. | Standard for general-purpose OS (Linux, Windows). |
| **Prevention** | Violate at least 1 Coffman condition statically | Order resources linearly ($F(R_i) < F(R_j)$ to eliminate circular wait), or request all resources upfront. | Low device utilization, restricted programming. |
| **Avoidance** | Dynamic state inspection | Ensure system remains in a **Safe State** at all times (**Banker's Algorithm**). | Requires knowing maximum future resource needs upfront. |
| **Detection & Recovery**| Periodic detection | Run wait-for graph cycle check; kill processes or preempt resources on deadlock. | High runtime overhead, complex rollback mechanism. |

---

## 4. Banker's Algorithm Formulas

Let $n$ = number of processes, $m$ = number of resource types:
* **Allocation Matrix $[n \times m]$:** Current resources allocated to each process.
* **Max Matrix $[n \times m]$:** Maximum resources process will ever need.
* **Need Matrix $[n \times m]$:**
  $$\text{Need}[i, j] = \text{Max}[i, j] - \text{Allocation}[i, j]$$
* **Available Vector $[m]$:** Unallocated resources currently free.
* **Safety Step:** A process $P_i$ can finish if:
  $$\text{Need}[i] \le \text{Available}$$
  Once $P_i$ completes, its allocated resources are returned to the pool:
  $$\text{Available}_{\text{new}} = \text{Available} + \text{Allocation}[i]$$

---

## 🔗 Curated Online Resources
* 📺 **Gate Smashers:** [Banker's Algorithm & Deadlocks](https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Deadlocks](https://gateoverflow.in/questions/operating-system/deadlock)
* 📚 **Standard Book:** Silberschatz & Galvin, *Operating System Concepts*, Chapter 8.
