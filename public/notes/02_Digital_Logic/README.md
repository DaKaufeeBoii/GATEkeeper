# 🔌 Subject 02: Digital Logic

**GATE Weightage:** ~4 – 6 Marks (100% Predictable, High-Scoring)  
**Standard Textbook:** *Digital Design* – M. Morris Mano & Michael D. Ciletti

---

## 🗺 Module Breakdown & Direct Links

1. [01_Boolean_Algebra_and_Minimization.md](file:///D:/Kaufee/padhai/GATE/notes/02_Digital_Logic/01_Boolean_Algebra_and_Minimization.md)
   * Boolean laws, Duality principle, De Morgan's theorems.
   * Canonical SOP & POS forms, Minterms & Maxterms.
   * Karnaugh Maps (K-Maps) up to 4/5 variables, Don't-Care conditions.
   * Prime Implicants (PI) and Essential Prime Implicants (EPI).
   * Functional completeness (NAND/NOR gates, 2:1 MUX).

2. [02_Combinational_Circuits.md](file:///D:/Kaufee/padhai/GATE/notes/02_Digital_Logic/02_Combinational_Circuits.md)
   * Half Adder, Full Adder, Ripple Carry Adder (Delay calculations).
   * Carry Lookahead Adder (CLA) generator & propagation terms.
   * Multiplexers (MUX) as universal logic modules, Cascading MUX.
   * Decoders, Encoders, Priority Encoders, Demultiplexers.
   * Magnitude Comparators (1-bit, 2-bit, n-bit).

3. [03_Sequential_Circuits_and_Counters.md](file:///D:/Kaufee/padhai/GATE/notes/02_Digital_Logic/03_Sequential_Circuits_and_Counters.md)
   * Latches vs Flip-Flops (SR, JK, D, T), Characteristic and Excitation tables.
   * Race-around condition in JK flip-flop and Master-Slave resolution.
   * Timing parameters: Setup time ($t_{\text{su}}$), Hold time ($t_h$), Clock frequency $f_{\max}$.
   * Asynchronous (Ripple) Counters vs Synchronous Counters (Modulo-N design).
   * Shift Registers (SISO, SIPO, PISO, PIPO), Ring Counter, Johnson Counter.

4. [04_Number_Representations_and_Computer_Arithmetic.md](file:///D:/Kaufee/padhai/GATE/notes/02_Digital_Logic/04_Number_Representations_and_Computer_Arithmetic.md)
   * Unsigned, Sign-Magnitude, 1's Complement, 2's Complement representations.
   * Range of numbers in $n$ bits, Sign extension.
   * Overflow detection in 2's complement addition ($C_{\text{in}} \oplus C_{\text{out}}$).
   * IEEE 754 Floating-Point Standard (Single Precision 32-bit & Double Precision 64-bit).

---

## ⚡ High-Priority Revision Triggers
* **Universal Gates:** NAND and NOR are universal. 2:1 MUX with inverted inputs or constants is functionally complete.
* **Johnson Counter Modulus:** $n$ flip-flops $\implies$ Mod-$2n$ counter with unused states $2^n - 2n$.
* **Ring Counter Modulus:** $n$ flip-flops $\implies$ Mod-$n$ counter.
* **Maximum Clock Frequency in Synchronous Circuit:**
  $$T_{\text{clk}} \ge t_{\text{pd, FF}} + t_{\text{comb}} + t_{\text{setup}}$$
* **Setup & Hold Time Violations:**
  $$T_{\text{clk}} \ge t_{\text{cq}} + t_{\text{comb, max}} + t_{\text{setup}} - t_{\text{skew}}$$
  $$t_{\text{cq}} + t_{\text{comb, min}} \ge t_{\text{hold}} + t_{\text{skew}}$$
