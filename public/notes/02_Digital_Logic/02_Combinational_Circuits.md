# ⚙ Combinational Circuits

**Syllabus:** Half adder, full adder, ripple carry adder, carry-lookahead adder, subtractors, multiplexers, demultiplexers, decoders, encoders, priority encoders, magnitude comparators, arithmetic logic units.  
**GATE Weightage:** 2 – 3 Marks.

---

## 1. Adders and Subtractors

### Half Adder vs Full Adder
* **Half Adder:**
  $$\text{Sum} = A \oplus B, \qquad \text{Carry} = A \cdot B$$
* **Full Adder:**
  $$\text{Sum} = A \oplus B \oplus C_{\text{in}}$$
  $$\text{Carry} = AB + BC_{\text{in}} + AC_{\text{in}} = AB + (A \oplus B)C_{\text{in}}$$
* Minimum 2-input NAND gates to build:
  * Half Adder $= 5$ NAND gates.
  * Full Adder $= 9$ NAND gates.

### Ripple Carry Adder (RCA) vs Carry Lookahead Adder (CLA)
* **$n$-bit Ripple Carry Adder Delay:**
  * Carry must propagate through all $n$ stages:
    $$T_{\text{RCA}} = t_{\text{sum\_first}} + (n - 1) t_{\text{carry}} + t_{\text{sum\_last}} = O(n)$$
* **Carry Lookahead Adder (CLA):**
  * Generate term: $G_i = A_i \cdot B_i$
  * Propagate term: $P_i = A_i \oplus B_i$ (or $A_i + B_i$)
  * Carry terms:
    $$C_1 = G_0 + P_0 C_0$$
    $$C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0$$
    $$C_{i+1} = G_i + P_i C_i$$
  * All carries computed in parallel in **constant time** $O(1)$ independent of $n$ (usually $2$ to $3$ gate delays), at the cost of higher fan-in and hardware complexity.

---

## 2. Multiplexers (MUX)

A $2^n \times 1$ MUX has $2^n$ data inputs, $n$ select lines, and 1 output:
$$Y = \sum_{i=0}^{2^n - 1} m_i \cdot I_i$$

### MUX as Universal Logic Module
* **Implementing an $(n+1)$-variable function using $2^n \times 1$ MUX:**
  1. Connect $n$ variables to the select lines.
  2. The remaining 1 variable (say $Z$) is fed into data inputs in one of 4 forms: $\{0, 1, Z, \overline{Z}\}$.
* **Implementing an $n$-variable function using $2^{n-1} \times 1$ MUX with NO external inverters:**
  Possible if there exists an input variable whose complement is not required.

---

## 3. Decoders and Encoders

* **$n \times 2^n$ Decoder:** Converts binary input code into $2^n$ minterm outputs (Active High or Active Low).
  * A full adder can be constructed with one $3 \times 8$ decoder and two OR gates:
    $$\text{Sum} = \sum m(1, 2, 4, 7), \qquad \text{Carry} = \sum m(3, 5, 6, 7)$$
* **Priority Encoder ($2^n \times n$):** If multiple inputs are simultaneously 1, output corresponds to the highest-indexed active input.

---

## 4. Magnitude Comparators

For two 1-bit inputs $A$ and $B$:
* $A = B \implies A \odot B$ (XNOR)
* $A > B \implies A \overline{B}$
* $A < B \implies \overline{A} B$
For $n$-bit numbers $A$ and $B$, equality is computed as the AND of XNORs of all individual bits:
$$(A = B) = \prod_{i=0}^{n-1} (A_i \odot B_i)$$

---

## 🔗 Curated Online Resources
* 📺 **Neso Academy:** [Combinational Logic Circuits](https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3kWf646MMg9fYbP31II)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Multiplexers & Adders](https://gateoverflow.in/questions/digital-logic/combinational-circuits)
* 📚 **Standard Book:** M. Morris Mano, *Digital Design*, Chapter 4.
