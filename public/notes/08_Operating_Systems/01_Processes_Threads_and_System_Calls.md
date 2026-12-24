# 🔄 Processes, Threads, and System Calls

**Syllabus:** Process control block (PCB), process states, context switching, CPU dual-mode operation, system calls, fork() system call tracing, zombie/orphan processes, User-level threads vs Kernel-level threads.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Process Concept & States

A process is a program in execution containing Code (Text), Data, Heap, and Stack.
* **Process States:**
  * **New $\to$ Ready:** Long-term scheduler (Job scheduler) controls the degree of multiprogramming.
  * **Ready $\to$ Running:** Short-term scheduler (CPU scheduler) allocates CPU.
  * **Running $\to$ Waiting/Blocked:** Process waits for I/O event or signal.
  * **Waiting $\to$ Ready:** I/O completion event occurs.
  * **Running $\to$ Terminated:** Execution completes.
  * **Suspended Ready / Suspended Blocked:** Medium-term scheduler swaps process to disk when RAM is congested.
* **Process Control Block (PCB):** Stores Process ID (PID), Process State, Program Counter (`PC`), CPU registers, memory management information, accounting information, and open file descriptors.

---

## 2. The `fork()` System Call & Process Trees

`fork()` clones the calling process, creating an exact copy (Child Process) with independent memory space.
* **Return Value:**
  * Returns `0` to the newly created child process.
  * Returns child's `PID` (> 0) to the parent process.
  * Returns `< 0` on failure.
* **Counting Created Processes ($n$ consecutive `fork()` calls):**
  $$\text{Total Processes Created} = 2^n, \qquad \text{Child Processes Created} = 2^n - 1$$

### Boolean Expressions with `fork()` (Major GATE Trap)
Due to short-circuit evaluation in C:
* In `fork() && fork()`: The right `fork()` is executed ONLY if the left `fork()` returned non-zero (i.e., only executed by the Parent!).
* In `fork() || fork()`: The right `fork()` is executed ONLY if the left `fork()` returned 0 (i.e., only executed by the Child!).

### Zombie vs Orphan Processes
* **Zombie Process:** Process that has terminated execution, but its exit status has not yet been read by its parent via `wait()`. Its entry remains in the process table.
* **Orphan Process:** Parent process terminates before its child process. The child is adopted by `init` / `systemd` (PID 1), which periodically calls `wait()` to clean up.

---

## 3. Threads: User-Level (ULT) vs Kernel-Level (KLT)

| Feature | User-Level Threads (ULT) | Kernel-Level Threads (KLT) |
| :--- | :--- | :--- |
| **Management** | User-space thread library (pthreads). OS kernel is unaware of threads. | Managed directly by the OS Kernel. |
| **Context Switching**| Extremely fast (No kernel mode switch needed). | Slower (Requires trap into kernel mode). |
| **System Call Blocking**| If one thread makes a blocking system call, the **entire process blocks**. | If one thread blocks, the kernel can schedule another thread of the same process. |
| **Multicore Scaling**| Cannot run threads in parallel across multiple CPU cores. | **True multicore parallelism** supported natively. |

---

## 🔗 Curated Online Resources
* 📺 **Vishvadeep Gothi:** [Processes, Threads & System Calls](https://www.youtube.com/results?search_query=vishvadeep+gothi+operating+systems)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Fork System Call](https://gateoverflow.in/questions/operating-system/system-calls)
* 📚 **Standard Book:** Silberschatz & Galvin, *Operating System Concepts*, Chapters 3 & 4.
