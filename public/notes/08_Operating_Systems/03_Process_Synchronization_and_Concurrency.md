# 🔒 Process Synchronization and Concurrency

**Syllabus:** Critical Section Problem, Mutual Exclusion, Progress, Bounded Waiting, Peterson's algorithm, Hardware atomic instructions (Test-and-Set, Swap), Semaphores (Binary, Counting), Classic synchronization problems (Producer-Consumer, Reader-Writer, Dining Philosophers), Monitors.  
**GATE Weightage:** 2 – 4 Marks.

---

## 1. The Critical Section Problem Criteria

A valid synchronization mechanism for cooperating processes accessing shared resources must satisfy:

1. **Mutual Exclusion (Mandatory Primary Criterion):**
   If process $P_i$ is executing in its critical section, then no other processes can be executing in their critical sections.
2. **Progress (Mandatory Primary Criterion):**
   If no process is executing in its critical section and some processes wish to enter, then only those processes not executing in their remainder sections can participate in deciding who enters next, and this selection cannot be postponed indefinitely.
3. **Bounded Waiting (Secondary Criterion):**
   There exists a bound on the number of times that other processes are allowed to enter their critical sections after a process has made a request to enter and before that request is granted (prevents starvation).

---

## 2. Peterson's Algorithm (Two-Process Software Solution)

Shared variables:
```c
int turn;
bool flag[2] = {false, false};
```

Code for Process $P_i$ (with peer process $P_j$, where $j = 1 - i$):
```c
do {
    flag[i] = true;      // Express intent to enter
    turn = j;            // Be polite: grant turn to peer
    while (flag[j] && turn == j); // Busy wait
    
    // CRITICAL SECTION
    
    flag[i] = false;     // Exit section: relinquish intent
    
    // REMAINDER SECTION
} while (true);
```
* **Proof:** Satisfies **Mutual Exclusion**, **Progress**, and **Bounded Waiting** on sequentially consistent architectures.

---

## 3. Semaphores: Counting & Binary

A semaphore $S$ is an integer variable accessed only via two atomic operations:

```c
wait(S) / P(S):
    while (S <= 0); // Busy wait (or block process in sleep queue)
    S--;

signal(S) / V(S):
    S++;
```

### Classic Synchronization Patterns
* **Producer-Consumer Problem (Bounded Buffer of size $N$):**
  * `mutex = 1` (Binary semaphore for buffer mutual exclusion).
  * `empty = N` (Counting semaphore tracking free slots).
  * `full = 0` (Counting semaphore tracking filled slots).
  * Producer: `wait(empty) $\to$ wait(mutex) $\to$ [Insert] $\to$ signal(mutex) $\to$ signal(full)`.
  * Consumer: `wait(full) $\to$ wait(mutex) $\to$ [Remove] $\to$ signal(mutex) $\to$ signal(empty)`.
  * *Trap:* Reversing `wait(empty)` and `wait(mutex)` creates **Deadlock** if buffer is full!

---

## 🔗 Curated Online Resources
* 📺 **Vishvadeep Gothi:** [Process Synchronization & Semaphores](https://www.youtube.com/results?search_query=vishvadeep+gothi+synchronization)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Semaphores & Concurrency](https://gateoverflow.in/questions/operating-system/process-synchronization)
* 📚 **Standard Book:** Silberschatz & Galvin, *Operating System Concepts*, Chapters 6 & 7.
