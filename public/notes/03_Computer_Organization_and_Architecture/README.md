# 💻 Subject 03: Computer Organization and Architecture (COA)

**GATE Weightage:** ~8 – 10 Marks (Heavy Numerical Focus)  
**Standard Textbooks:**
* *Computer Organization and Embedded Systems* – Carl Hamacher, Zvonko Vranesic, Safwat Zaky
* *Computer Systems: A Programmer's Perspective (CS:APP)* – Randal E. Bryant & David R. O'Hallaron
* *Computer Organization and Design: The Hardware/Software Interface* – David A. Patterson & John L. Hennessy

---

## 🗺 Module Breakdown & Direct Links

1. [01_Machine_Instructions_and_Addressing_Modes.md](file:///D:/Kaufee/padhai/GATE/notes/03_Computer_Organization_and_Architecture/01_Machine_Instructions_and_Addressing_Modes.md)
   * RISC vs CISC architectural philosophy.
   * Instruction formats (0, 1, 2, 3 address architectures), Opcode expansion technique.
   * Addressing modes: Immediate, Direct/Absolute, Indirect, Register, Register Indirect, Indexed, Base-Register, Relative (PC-relative), Auto-increment/decrement.
   * Effective address calculation and memory reference counts.

2. [02_ALU_Datapath_and_Control_Unit.md](file:///D:/Kaufee/padhai/GATE/notes/03_Computer_Organization_and_Architecture/02_ALU_Datapath_and_Control_Unit.md)
   * Single-bus, two-bus, three-bus CPU datapath organization.
   * Micro-operations and control signals for fetch, decode, execute cycles.
   * Hardwired control unit (Speed, PLA, decoder) vs Microprogrammed control unit (Flexibility, Control ROM).
   * Horizontal vs Vertical microinstructions, Control word size calculations.

3. [03_Instruction_Pipelining_and_Hazards.md](file:///D:/Kaufee/padhai/GATE/notes/03_Computer_Organization_and_Architecture/03_Instruction_Pipelining_and_Hazards.md)
   * 5-Stage MIPS/RISC pipeline (IF, ID/RF, EX, MEM, WB).
   * Ideal speedup, throughput, efficiency, clock cycle time.
   * Structural hazards, Data hazards (RAW, WAR, WAW), Operand forwarding (bypassing).
   * Control hazards (Branch penalty), Branch prediction, Delayed branching.

4. [04_Memory_Hierarchy_and_Cache_Mapping.md](file:///D:/Kaufee/padhai/GATE/notes/03_Computer_Organization_and_Architecture/04_Memory_Hierarchy_and_Cache_Mapping.md)
   * Locality of reference (Spatial vs Temporal).
   * Direct mapped, Fully associative, and $k$-way Set-associative cache mapping.
   * Tag, Set index, Word/Block offset bit-splitting formulas.
   * Cache replacement policies: FIFO, LRU, Optimal.
   * Write policies: Write-through vs Write-back, Write-allocate vs No-write-allocate.
   * Effective Memory Access Time (EMAT) for single and multi-level caches.

5. [05_IO_Interface_Interrupts_and_DMA.md](file:///D:/Kaufee/padhai/GATE/notes/03_Computer_Organization_and_Architecture/05_IO_Interface_Interrupts_and_DMA.md)
   * Memory-mapped I/O vs Isolated (Port-mapped) I/O.
   * Programmed I/O vs Interrupt-driven I/O.
   * Interrupt processing cycle, Vectored vs Non-vectored interrupts, Priority interrupt daisy chaining.
   * Direct Memory Access (DMA): Burst mode, Cycle stealing mode, Interleaved mode.
   * DMA data transfer throughput calculations and bus cycle stealing percentage.
