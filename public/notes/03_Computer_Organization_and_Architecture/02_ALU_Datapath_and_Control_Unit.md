# 🎛 ALU, Datapath, and Control Unit Design

**Syllabus:** Single-bus vs multi-bus datapath, micro-operations, fetch/execute cycle timing, hardwired control unit, microprogrammed control unit, horizontal vs vertical microinstructions, control store size calculations.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Datapath Organization & Micro-Operations

A **datapath** comprises processor registers, internal buses, and the ALU.

### Single-Bus Datapath
* Only one internal bus connects all internal registers and the ALU.
* At any given clock cycle, **at most one register can place data on the bus**.
* To perform $R3 \leftarrow R1 + R2$:
  1. $T_1: R1_{\text{out}}, Y_{\text{in}}$ (Latch $R1$ into temporary register $Y$).
  2. $T_2: R2_{\text{out}}, \text{Add}, Z_{\text{in}}$ (ALU computes $Y + R2$ and latches output into $Z$).
  3. $T_3: Z_{\text{out}}, R3_{\text{in}}$ (Transfer result from $Z$ to $R3$).
  *(Requires 3 distinct clock steps due to bus contention)*.
* **Multi-Bus Datapath (e.g., 3-bus):** Two buses supply both operands simultaneously to ALU inputs, and the third bus receives the output. The same operation can be executed in **1 single clock cycle**.

---

## 2. Hardwired vs Microprogrammed Control Unit

| Parameter | Hardwired Control Unit | Microprogrammed Control Unit |
| :--- | :--- | :--- |
| **Implementation** | Combinational circuit (Logic gates, decoders, flip-flops, PLAs) | Software-like microprograms stored in **Control Memory (ROM)** |
| **Speed** | **Extremely Fast** (Limited only by gate delays) | Slower (Limited by ROM access time) |
| **Instruction Set** | Suited for **RISC** architectures | Suited for **CISC** architectures |
| **Modifiability** | Inflexible (Requires hardware redesign to alter or add instructions) | Highly flexible (Simply update microcode in ROM) |
| **Hardware Cost** | High for complex instruction sets | Lower for complex architectures |

---

## 3. Horizontal vs Vertical Microinstructions

```
Horizontal Microinstruction:
┌──────────────────────┬──────────────────────┬──────────────────┬─────────────┐
│ Control Signal 1 (1) │ Control Signal 2 (1) │ ... Signal k (1) │ Next Addr   │
└──────────────────────┴──────────────────────┴──────────────────┴─────────────┘
  * 1 bit per control signal (No decoding needed, wide control word, fast)

Vertical Microinstruction:
┌──────────────────────┬──────────────────────┬──────────────────┬─────────────┐
│ Decoded Field A (3b) │ Decoded Field B (4b) │ ... Field M (2b) │ Next Addr   │
└──────────────────────┴──────────────────────┴──────────────────┴─────────────┘
  * Signals grouped mutually exclusively (Decoders required, compact control word)
```

### Control Memory Size Calculation Formula
Let:
* Number of control signals $= N$.
* If horizontal: Control bits $= N$.
* If vertical: Group mutually exclusive signals into $k$ groups of sizes $g_1, g_2, \dots, g_k$. Bits needed $= \sum_{i=1}^k \lceil \log_2(g_i + 1) \rceil$ (the $+1$ is for the "no operation" state).
* Branch / Address condition bits $= C$.
* Total words in Control Store $= W$. Address bits $= \lceil \log_2 W \rceil$.
$$\text{Total Control Word Size} = (\text{Control Bits}) + C + \lceil \log_2 W \rceil$$
$$\text{Total Control Store Capacity} = W \times (\text{Total Control Word Size bits})$$

---

## 🔗 Curated Online Resources
* 📺 **NPTEL (Prof. Indranil Sengupta):** [Control Unit Design](https://nptel.ac.in/courses/106105163)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Control Unit PYQs](https://gateoverflow.in/questions/computer-organization/control-unit-design)
* 📚 **Standard Book:** Carl Hamacher, *Computer Organization*, Chapter 7.
