# 🔌 I/O Interface, Interrupts, and DMA

**Syllabus:** Memory-mapped I/O vs Port-mapped I/O, Programmed I/O, Interrupt-driven I/O, vectored interrupts, daisy chaining, Direct Memory Access (DMA), cycle stealing, burst mode, bus arbitration.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. I/O Addressing: Memory-Mapped vs Isolated I/O

| Feature | Memory-Mapped I/O | Isolated / Port-Mapped I/O |
| :--- | :--- | :--- |
| **Address Space** | I/O devices share the same address space as main memory. | Separate independent address spaces for memory and I/O. |
| **Control Signals** | Common $\text{MEMR} / \text{MEMW}$ lines; no special I/O signals. | Distinct $\text{IOR} / \text{IOW}$ control signals. |
| **Instructions** | Any memory instruction (`MOV`, `LOAD`, `ADD`) can access I/O ports. | Requires dedicated instructions (e.g., `IN`, `OUT` in x86). |
| **Address Bus Usage**| Full address bus width used (consumes part of RAM address space). | Smaller address bus width for I/O (e.g., 8-bit or 16-bit port addresses). |

---

## 2. Modes of I/O Data Transfer

1. **Programmed I/O:**
   * CPU constantly polls the I/O status register in a tight loop ("busy waiting") until the device is ready.
   * High CPU wastage; zero concurrency.
2. **Interrupt-Driven I/O:**
   * CPU issues I/O command and continues executing other tasks.
   * Device raises an **Interrupt Request (INTR)** when ready.
   * CPU saves program state (`PC` and flags on stack), executes the **Interrupt Service Routine (ISR)**, and resumes original execution upon `IRET`.
   * **Vectored Interrupt:** The interrupting device supplies an interrupt vector (address or index) directly pointing to its ISR.
   * **Non-Vectored Interrupt:** Fixed hardware memory address for ISR; ISR polls devices to find who interrupted.

---

## 3. Direct Memory Access (DMA)

The DMA Controller (DMAC) takes over the system buses (address, data, and control) from the CPU to transfer blocks of data directly between high-speed peripheral devices and main memory.

```
       ┌──────────┐   Hold Request (HOLD)   ┌─────┐
       │   CPU    │ ──────────────────────► │ DMA │
       │          │ ◄────────────────────── │     │
       └──────────┘    Hold Acknowledge     └─────┘
                                               │
                                System Buses   ▼
                             ┌───────────────────┐
                             │    Main Memory    │
                             └───────────────────┘
```

### DMA Transfer Modes
1. **Burst Mode (Block Transfer):**
   * DMAC takes control of buses and transfers the entire data block continuously without releasing the bus.
   * CPU is suspended throughout the transfer.
2. **Cycle Stealing Mode:**
   * DMAC steals one bus cycle from the CPU per word/byte transferred, then yields the bus back.
   * Best balance for CPU and peripheral concurrency.

### Calculation Formulas in GATE
* Let:
  * Device Data Transfer Rate $= R_d$ bytes/second.
  * Bus Cycle Time $= T_b$ seconds.
  * Time to prepare 1 byte of data $= \frac{1}{R_d}$ seconds.
* **Percentage of CPU Time "Stolen" by DMA in Cycle Stealing Mode:**
  $$\% \text{ Cycle Stealing} = \frac{\text{Time bus is used per byte}}{\text{Time taken to prepare 1 byte}} \times 100 = \frac{T_b}{1 / R_d} \times 100 = (R_d \times T_b) \times 100\%$$

---

## 🔗 Curated Online Resources
* 📺 **NPTEL (Prof. Indranil Sengupta):** [Input-Output Organization](https://nptel.ac.in/courses/106105163)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow DMA & Interrupts](https://gateoverflow.in/questions/computer-organization/io-organization)
* 📚 **Standard Book:** Carl Hamacher, *Computer Organization*, Chapter 4.
