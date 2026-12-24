# ⏱ CPU Scheduling Algorithms

**Syllabus:** CPU-burst and I/O-burst cycles, Preemptive vs Non-preemptive scheduling, FCFS, SJF, SRTF, Round Robin (RR), Priority scheduling, Multi-level queue scheduling, Turnaround time, Waiting time, Response time, Convoy effect, Starvation.  
**GATE Weightage:** 2 – 3 Marks.

---

## 1. Scheduling Metrics & Core Formulas

For a set of processes $P_1, P_2, \dots, P_n$ with Arrival Times ($AT$) and Burst Times ($BT$):
* **Completion Time ($CT$):** Time at which process finishes execution.
* **Turnaround Time ($TAT$):**
  $$TAT = CT - AT$$
* **Waiting Time ($WT$):**
  $$WT = TAT - BT$$
* **Response Time ($RT$):** Time from arrival until first time CPU is allocated.
  $$RT = (\text{Time of First CPU Allocation}) - AT$$
  *(For non-preemptive algorithms, $RT = WT$)*.

---

## 2. Algorithms Comparison & Characteristics

| Algorithm | Preemptive? | Selection Metric | Advantages | Drawbacks / Pitfalls |
| :--- | :---: | :--- | :--- | :--- |
| **First-Come First-Served (FCFS)**| No | Smallest $AT$ | Simple, zero overhead | **Convoy Effect** (Short processes stuck behind long CPU-bound process) |
| **Shortest Job First (SJF)** | No | Smallest $BT$ | **Proved optimal** minimum average waiting time for non-preemptive | Starvation of long jobs; requires knowing future burst times |
| **Shortest Remaining Time First (SRTF)**| **Yes** | Smallest remaining $BT$ | **Proved optimal** minimum average waiting time overall | Severe starvation of long jobs; frequent context-switch overhead |
| **Round Robin (RR)** | **Yes** | Smallest $AT$ + Time Quantum $q$ | Fair, low response time; ideal for time-sharing | If $q \to \infty$, becomes FCFS; if $q \to 0$, massive context switch overhead |
| **Priority Scheduling** | Both | Highest priority | Supports urgency / real-time needs | **Starvation** of low-priority processes (Resolved via **Aging**) |

---

## 3. Step-by-Step Problem Solving with Gantt Charts

When solving any scheduling question in GATE:
1. **Always track the Ready Queue explicitly** as time progresses (especially when processes arrive while another is executing).
2. For **Preemptive Priority / SRTF**:
   * Check at every process arrival time whether the arriving process has a strictly shorter remaining burst time or higher priority than the currently running process.
3. For **Round Robin**:
   * When a process completes its quantum at time $t$ simultaneously with a new process arriving at time $t$, **insert the newly arriving process into the ready queue BEFORE the expired process**!

---

## 🔗 Curated Online Resources
* 📺 **Gate Smashers (Varun Singla):** [CPU Scheduling Algorithms Playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow CPU Scheduling](https://gateoverflow.in/questions/operating-system/cpu-scheduling)
* 📚 **Standard Book:** Silberschatz & Galvin, *Operating System Concepts*, Chapter 5.
