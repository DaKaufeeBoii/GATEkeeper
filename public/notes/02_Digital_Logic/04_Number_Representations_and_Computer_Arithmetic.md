# 🔢 Number Representations and Computer Arithmetic

**Syllabus:** Unsigned integers, signed magnitude, 1's complement, 2's complement representations, fixed-point representation, overflow detection, IEEE 754 floating-point standard (Single and Double precision).  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Integer Representations Comparison ($n$ bits)

| Representation | Range of Values | Representation of Zero | Arithmetic Simplicity |
| :--- | :---: | :---: | :--- |
| **Unsigned** | $0 \text{ to } 2^n - 1$ | Single ($00\dots0$) | Simple |
| **Signed Magnitude** | $-(2^{n-1} - 1) \text{ to } +(2^{n-1} - 1)$ | Dual ($+0 = 00\dots0, -0 = 10\dots0$) | Complex |
| **1's Complement** | $-(2^{n-1} - 1) \text{ to } +(2^{n-1} - 1)$ | Dual ($+0 = 00\dots0, -0 = 11\dots1$) | End-around carry required |
| **2's Complement** | **$-2^{n-1} \text{ to } +(2^{n-1} - 1)$** | **Unique ($00\dots0$)** | Standard hardware adder works directly |

### Sign Extension Rule
* When extending an $n$-bit 2's complement number to $m$ bits ($m > n$), replicate the sign bit into all new high-order positions.
  * E.g., `1101` (4-bit $-3$) $\to$ `11111101` (8-bit $-3$).
  * E.g., `0101` (4-bit $+5$) $\to$ `00000101` (8-bit $+5$).

---

## 2. Overflow in 2's Complement Arithmetic

Overflow occurs when the result of adding two numbers of the same sign exceeds the representable range of the $n$-bit register:
* $(+) + (+) = (-)$ $\implies$ **Overflow**
* $(-) + (-) = (+)$ $\implies$ **Overflow**
* Adding numbers of opposite signs can **NEVER** cause overflow.

### Hardware Detection Formula
Let $C_{\text{in}}$ be the carry into the sign bit (MSB) and $C_{\text{out}}$ be the carry out of the sign bit:
$$\text{Overflow} = C_{\text{in}} \oplus C_{\text{out}}$$
*(If $C_{\text{in}} \ne C_{\text{out}}$, overflow has occurred!)*

---

## 3. IEEE 754 Floating-Point Standard

```
Single Precision (32-bit):
 1 bit       8 bits                  23 bits
┌──────┬──────────────────┬──────────────────────────────────────────┐
│ Sign │  Exponent (E)    │              Mantissa (M)                │
└──────┴──────────────────┴──────────────────────────────────────────┘
  s         e_7 ... e_0                  m_22 ... m_0

Double Precision (64-bit):
 1 bit      11 bits                  52 bits
┌──────┬──────────────────┬──────────────────────────────────────────┐
│ Sign │  Exponent (E)    │              Mantissa (M)                │
└──────┴──────────────────┴──────────────────────────────────────────┘
```

### Single Precision Formula & Bias
* **Bias:** Single Precision Bias $= 2^{8-1} - 1 = 127$. Double Precision Bias $= 2^{11-1} - 1 = 1023$.
* **Normalized Numbers ($0 < E < 255$):**
  $$V = (-1)^S \times (1.M) \times 2^{E - 127}$$
  *(Implicit leading 1 before the binary point)*
* **Special Cases:**
  * **$E = 0, M = 0$:** Zero ($\pm 0$ depending on sign bit).
  * **$E = 0, M \ne 0$:** Denormalized (Subnormal) numbers:
    $$V = (-1)^S \times (0.M) \times 2^{-126}$$
  * **$E = 255, M = 0$:** Infinity ($\pm \infty$).
  * **$E = 255, M \ne 0$:** NaN (Not a Number, invalid operation e.g. $0/0$).

---

## 🔗 Curated Online Resources
* 📺 **Neso Academy:** [Floating Point Representation](https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3kWf646MMg9fYbP31II)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Number Representation](https://gateoverflow.in/questions/digital-logic/number-representation)
* 📚 **Standard Book:** Carl Hamacher, *Computer Organization*, Chapter 9.
