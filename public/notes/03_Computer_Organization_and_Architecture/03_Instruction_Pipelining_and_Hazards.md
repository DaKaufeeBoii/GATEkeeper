# ⚡ Instruction Pipelining and Hazards

**Syllabus:** Instruction pipelining, pipeline stages, clock cycle time, ideal speedup, throughput, efficiency, pipeline hazards (structural, data, control), operand forwarding, branch penalty, delayed branching.  
**GATE Weightage:** 2 – 4 Marks (Guaranteed High-Yield Topic).

---

## 1. Pipelining Metrics & Formulas

In a $k$-stage pipeline executing $n$ instructions:
* **Stage Delay ($\tau_i$) and Register Overhead ($t_r$):**
  $$\text{Clock Cycle Time } \tau = \max(\tau_1, \tau_2, \dots, \tau_k) + t_r$$
* **Total Execution Time:**
  * Non-pipelined: $T_{\text{non-pipe}} = n \cdot \sum_{i=1}^k \tau_i$
  * Pipelined: $T_{\text{pipe}} = [k + (n - 1)] \cdot \tau$
* **Speedup ($S$):**
  $$S = \frac{T_{\text{non-pipe}}}{T_{\text{pipe}}} = \frac{n \cdot k \cdot \tau}{(k + n - 1) \cdot \tau} \xrightarrow{n \to \infty} k$$
* **Throughput:**
  $$\text{Throughput} = \frac{n}{[k + (n - 1)] \cdot \tau} \xrightarrow{n \to \infty} \frac{1}{\tau} \text{ instructions per second}$$
* **Efficiency ($\eta$):**
  $$\eta = \frac{\text{Speedup}}{k} = \frac{n}{k + n - 1}$$

---

## 2. Pipeline Hazards & Resolution Strategies

### 1. Structural Hazard (Resource Conflict)
* **Cause:** Two or more instructions in different stages attempt to use the same hardware resource simultaneously (e.g., single unified memory for both Instruction Fetch and Data Load/Store).
* **Remedies:**
  * Stall the pipeline (insert a pipeline bubble).
  * Use **Harvard Architecture** (Separate Instruction Memory/Cache and Data Memory/Cache).
  * Duplicate hardware (e.g., separate read and write ports on register file).

### 2. Data Hazards (Data Dependencies)
* **Read-After-Write (RAW) [True Data Dependency]:**
  * Instruction $I_2$ tries to read a register before instruction $I_1$ writes to it.
  * *Example:*
    * $I_1: \text{ADD } \mathbf{R1}, R2, R3$ (Writes to $R1$ in Stage 5: WB).
    * $I_2: \text{SUB } R4, \mathbf{R1}, R5$ (Reads $R1$ in Stage 2: ID/RF).
* **Write-After-Read (WAR) [Anti-dependency]:**
  * Occurs in out-of-order execution when $I_2$ writes before $I_1$ reads old value.
* **Write-After-Write (WAW) [Output dependency]:**
  * Occurs in out-of-order execution when $I_2$ writes before $I_1$ finishes writing.
* **Resolutions for RAW Data Hazards:**
  * **Operand Forwarding (Bypassing):** Forward result directly from ALU output (EX stage) or Memory output (MEM stage) to the ALU input multiplexer, saving 1 to 2 stall cycles.
  * **Load-Use Stall:** Even with forwarding, a `LOAD` followed immediately by a dependent instruction requires **1 mandatory stall cycle** because load data is available only after the MEM stage.
  * **Software Compiler Scheduling:** Inserting independent instructions between the producer and consumer.

### 3. Control Hazards (Branch Hazards)
* **Cause:** The pipeline fetches the next instruction before the branch condition and target address are resolved (typically resolved in EX or MEM stage).
* **Branch Penalty:** Number of stall cycles introduced when a conditional branch is taken.
  $$\text{Branch Penalty} = \text{Stage where Target PC is Updated} - 1$$
* **Resolutions:**
  * **Delayed Branching:** Compiler fills branch delay slots with useful instructions.
  * **Branch Prediction:** Static (assume branch not taken) or Dynamic (2-bit branch history table).

---

## 3. Average CPI with Stalls

$$\text{CPI}_{\text{avg}} = 1 + (\text{Stalls per Instruction})$$
$$\text{CPI}_{\text{avg}} = 1 + \sum (\text{Frequency of Hazard}_i \times \text{Stall Penalty}_i)$$
$$\text{Actual Speedup} = \frac{k}{\text{CPI}_{\text{avg}}} \times \frac{\tau_{\text{non-pipe}}}{k \cdot \tau_{\text{pipe}}}$$

---

## 🔗 Curated Online Resources
* 📺 **Vishvadeep Gothi:** [Pipelining Hazards Masterclass](https://www.youtube.com/results?search_query=vishvadeep+gothi+pipelining)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Pipelining PYQs](https://gateoverflow.in/questions/computer-organization/pipelining)
* 📚 **Standard Book:** Patterson & Hennessy, *Computer Organization and Design*, Chapter 4.
