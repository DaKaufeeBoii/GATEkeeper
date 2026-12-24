# ⏱ Sequential Circuits and Counters

**Syllabus:** Latches and flip-flops (SR, JK, D, T), characteristic equations, excitation tables, race-around condition, master-slave flip-flop, synchronous and asynchronous counters, shift registers, ring counters, Johnson counters, setup time and hold time analysis.  
**GATE Weightage:** 2 – 4 Marks (Consistent high-frequency questions).

---

## 1. Flip-Flop Characteristic & Excitation Tables

| Flip-Flop | Characteristic Equation | Inputs | Next State $Q_{n+1}$ | Required Inputs for $Q_n \to Q_{n+1}$ |
| :--- | :--- | :---: | :---: | :---: |
| **SR** | $Q_{n+1} = S + R'Q_n \quad (SR = 0)$ | $S=0, R=0 \implies Q_n$ <br> $S=0, R=1 \implies 0$ <br> $S=1, R=0 \implies 1$ <br> $S=1, R=1 \implies$ **Invalid** | $0 \to 0: S=0, R=X$ <br> $0 \to 1: S=1, R=0$ <br> $1 \to 0: S=0, R=1$ <br> $1 \to 1: S=X, R=0$ |
| **JK** | $Q_{n+1} = J Q_n' + K' Q_n$ | $J=0, K=0 \implies Q_n$ <br> $J=0, K=1 \implies 0$ <br> $J=1, K=0 \implies 1$ <br> $J=1, K=1 \implies Q_n'$ (Toggle) | $0 \to 0: J=0, K=X$ <br> $0 \to 1: J=1, K=X$ <br> $1 \to 0: J=X, K=1$ <br> $1 \to 1: J=X, K=0$ |
| **D** | $Q_{n+1} = D$ | Transparent: $Q_{n+1} = D$ | $0 \to 0: D=0$ <br> $0 \to 1: D=1$ <br> $1 \to 0: D=0$ <br> $1 \to 1: D=1$ |
| **T** | $Q_{n+1} = T \oplus Q_n$ | $T=0 \implies Q_n$ <br> $T=1 \implies Q_n'$ | $0 \to 0: T=0$ <br> $0 \to 1: T=1$ <br> $1 \to 0: T=1$ <br> $1 \to 1: T=0$ |

---

## 2. Race-Around Condition & Master-Slave Flip-Flop

* **Race-Around Condition:** Occurs in a level-triggered JK flip-flop when $J = 1, K = 1$, and clock pulse width $t_p > t_{\text{pd}}$ (propagation delay of flip-flop). The output toggles uncontrollably multiple times during a single clock pulse.
* **Remedies:**
  1. Use edge-triggered flip-flops.
  2. Maintain clock pulse width $t_p < t_{\text{pd}}$ (difficult practically).
  3. Use **Master-Slave JK Flip-Flop** (Master captures inputs on rising edge, Slave transfers state on falling edge).

---

## 3. Counters: Asynchronous vs Synchronous

### Asynchronous (Ripple) Counter
* Clock is fed only to the first flip-flop; each subsequent stage is clocked by the output of the preceding stage.
* Cumulative propagation delay for $n$ flip-flops:
  $$T_{\text{delay}} = n \cdot t_{\text{pd, FF}}$$
* Maximum operating frequency:
  $$f_{\max} = \frac{1}{n \cdot t_{\text{pd, FF}}}$$

### Synchronous Counter
* Clock is applied simultaneously to all flip-flops.
* State transitions occur in parallel.
* Maximum operating frequency:
  $$T_{\text{clk}} \ge t_{\text{pd, FF}} + t_{\text{comb\_logic}}$$
  $$f_{\max} = \frac{1}{T_{\text{clk}}}$$

### Ring Counter vs Johnson Counter ($n$ Flip-Flops)
| Feature | Ring Counter | Twisted Ring / Johnson Counter |
| :--- | :---: | :---: |
| **Feedback Connection** | $Q_0 \to D_{n-1}$ (Direct) | $\overline{Q_0} \to D_{n-1}$ (Inverted) |
| **Modulus (Number of States)** | **$n$** | **$2n$** |
| **Unused States** | $2^n - n$ | $2^n - 2n$ |
| **Decoding Complexity** | No decoding gates needed | Simple 2-input AND gates |

---

## 4. Setup Time, Hold Time & Maximum Frequency

* **Setup Time ($t_{\text{su}}$):** Minimum duration data input must remain stable **before** the active clock edge.
* **Hold Time ($t_h$):** Minimum duration data input must remain stable **after** the active clock edge.
* **Maximum Clock Frequency Calculation:**
  $$T_{\text{clk}} \ge t_{\text{cq}} + t_{\text{comb}} + t_{\text{su}}$$
  $$f_{\max} = \frac{1}{T_{\text{clk}}}$$
* **Hold Time Constraint (Race condition check):**
  $$t_{\text{cq}} + t_{\text{comb\_min}} \ge t_{\text{hold}}$$
  *(Independent of clock period! Violation cannot be fixed by slowing down clock)*

---

## 🔗 Curated Online Resources
* 📺 **Neso Academy:** [Sequential Circuits & Flip-Flops](https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3kWf646MMg9fYbP31II)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Sequential Circuits PYQs](https://gateoverflow.in/questions/digital-logic/sequential-circuits)
* 📚 **Standard Book:** M. Morris Mano, *Digital Design*, Chapters 5 & 6.
