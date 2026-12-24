# 🖥 Subject 08: Operating Systems

**GATE Weightage:** ~8 – 10 Marks (Heavy Numerical & Process Concurrency Focus)  
**Standard Textbooks:**
* *Operating System Concepts (The Dinosaur Book)* – Silberschatz, Galvin, Gagne
* *Modern Operating Systems* – Andrew S. Tanenbaum

---

## 🗺 Module Breakdown & Direct Links

1. [01_Processes_Threads_and_System_Calls.md](file:///D:/Kaufee/padhai/GATE/notes/08_Operating_Systems/01_Processes_Threads_and_System_Calls.md)
   * Process states, PCB, Context switching overhead.
   * `fork()` system call execution tree tracing, zombie and orphan processes.
   * User mode vs Kernel mode, Trap instructions, Dual-mode CPU operation.
   * User-level threads (ULT) vs Kernel-level threads (KLT), Multithreading models (Many-to-One, One-to-One, Many-to-Many).

2. [02_CPU_Scheduling_Algorithms.md](file:///D:/Kaufee/padhai/GATE/notes/08_Operating_Systems/02_CPU_Scheduling_Algorithms.md)
   * Non-preemptive vs Preemptive scheduling.
   * Gantt chart drawing for FCFS, SJF, Shortest Remaining Time First (SRTF), Round Robin (RR), Priority scheduling.
   * Turnaround time, Waiting time, Response time calculations.
   * Convoy effect, Starvation, Aging technique.

3. [03_Process_Synchronization_and_Concurrency.md](file:///D:/Kaufee/padhai/GATE/notes/08_Operating_Systems/03_Process_Synchronization_and_Concurrency.md)
   * Critical Section Problem: Mutual Exclusion, Progress, Bounded Waiting.
   * Hardware solutions: Test-and-Set, Swap instructions.
   * Peterson's Algorithm proof for two processes.
   * Counting and Binary Semaphores (Wait/P and Signal/V operations).
   * Classic synchronization problems: Producer-Consumer (Bounded Buffer), Reader-Writer (Priority issues), Dining Philosophers.

4. [04_Deadlocks_Prevention_Avoidance_Detection.md](file:///D:/Kaufee/padhai/GATE/notes/08_Operating_Systems/04_Deadlocks_Prevention_Avoidance_Detection.md)
   * Four Coffman conditions (Mutual exclusion, Hold and wait, No preemption, Circular wait).
   * Resource Allocation Graph (RAG) and cycle criteria (single vs multiple instances).
   * Deadlock Prevention vs Avoidance vs Detection.
   * Banker's Algorithm (Safety algorithm and Resource Request algorithm).

5. [05_Memory_Management_Paging_Virtual_Memory.md](file:///D:/Kaufee/padhai/GATE/notes/08_Operating_Systems/05_Memory_Management_Paging_Virtual_Memory.md)
   * Contiguous allocation (First Fit, Best Fit, Worst Fit), Internal vs External fragmentation.
   * Paging: Virtual Address Split, Page Table structure, Inverted Page Tables.
   * Multi-Level Paging address translation formulas.
   * Translation Lookaside Buffer (TLB) and Effective Memory Access Time (EMAT).
   * Virtual memory, Page faults, Page replacement algorithms (FIFO, Belady's Anomaly, Optimal, LRU, Second-Chance/Clock), Thrashing.

6. [06_File_Systems_and_Disk_Scheduling.md](file:///D:/Kaufee/padhai/GATE/notes/08_Operating_Systems/06_File_Systems_and_Disk_Scheduling.md)
   * File allocation methods: Contiguous, Linked, Indexed (UNIX Inode structure and maximum file size calculations).
   * Disk geometry, Seek time, Rotational latency, Transfer time.
   * Disk scheduling algorithms: FCFS, SSTF, SCAN (Elevator), C-SCAN, LOOK, C-LOOK head movement calculations.
