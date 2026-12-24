# 🗜 Machine Instructions and Addressing Modes

**Syllabus:** Machine instructions, instruction formats (0, 1, 2, 3 address), expanding opcode technique, addressing modes (immediate, direct, indirect, register, register indirect, displacement, PC-relative, indexed, base register), effective address calculation.  
**GATE Weightage:** 2 – 3 Marks.

---

## 1. Instruction Formats & Expanding Opcode

* **Instruction Cycle:** Fetch $\to$ Decode $\to$ Effective Address Calculation $\to$ Execute $\to$ Interrupt Check.
* **Address Architectures:**
  * **3-Address:** `ADD R1, R2, R3` ($R1 \leftarrow R2 + R3$). High code density, longer instruction length.
  * **2-Address:** `ADD R1, R2` ($R1 \leftarrow R1 + R2$). Destructive overwrite of one operand.
  * **1-Address (Accumulator):** `ADD X` ($AC \leftarrow AC + M[X]$). Implicit accumulator register.
  * **0-Address (Stack Architecture):** `ADD` ($\text{TOS} \leftarrow \text{TOS} + \text{NEXT}$). Implicit top-of-stack operands.

### Expanding Opcode Technique
Allows different instruction formats to share a fixed-length instruction word:
$$\text{Free Opcode Patterns for Next Format} = (\text{Total Available Patterns} - \text{Used Patterns}) \times 2^{\text{bits freed}}$$

---

## 2. Comprehensive Addressing Modes Reference

The **Effective Address (EA)** is the actual physical memory address of the operand.

| Addressing Mode | Syntax / Notation | Effective Address (EA) | Memory References for Operand | Primary Use Case in Compilers / OS |
| :--- | :--- | :---: | :---: | :--- |
| **Immediate** | `MOV R1, #50` | No EA (Operand in instruction) | **0** | Initializing constants |
| **Register** | `ADD R1, R2` | EA is Register $R2$ | **0** | Fast access to active local variables |
| **Direct / Absolute**| `LOAD R1, 1000` | $\text{EA} = 1000$ | **1** | Accessing static/global variables |
| **Register Indirect**| `LOAD R1, (R2)` | $\text{EA} = [R2]$ | **1** | Pointers, dynamic memory dereference |
| **Memory Indirect** | `LOAD R1, @1000` | $\text{EA} = M[1000]$ | **2** | Pointer variables residing in memory |
| **PC-Relative** | `BR offset` | $\text{EA} = \text{PC} + \text{offset}$ | **0 / 1** | Position-independent code, conditional branching |
| **Base Register** | `LOAD R1, offset(Rb)`| $\text{EA} = [Rb] + \text{offset}$ | **1** | Relocation of program in memory, structs |
| **Indexed** | `LOAD R1, offset(Ri)`| $\text{EA} = [Ri] + \text{offset}$ | **1** | Array traversal ($A[i]$) |
| **Auto-Increment** | `LOAD R1, (R2)+` | $\text{EA} = [R2]; \; R2 \leftarrow R2 + d$| **1** | Loops, pushing/popping from stacks, arrays |

> [!CAUTION]
> **PC-Relative Calculation Trap in GATE:**
> The value of `PC` used in $\text{EA} = \text{PC} + \text{offset}$ is the address of the **NEXT instruction** (after increment during fetch stage), NOT the address of the current branch instruction itself!

---

## 🔗 Curated Online Resources
* 📺 **Vishvadeep Gothi (Unacademy/YouTube):** [Addressing Modes & Instruction Formats](https://www.youtube.com/results?search_query=vishvadeep+gothi+addressing+modes)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Addressing Modes](https://gateoverflow.in/questions/computer-organization/addressing-modes)
* 📚 **Standard Book:** Carl Hamacher, *Computer Organization*, Chapter 2.
