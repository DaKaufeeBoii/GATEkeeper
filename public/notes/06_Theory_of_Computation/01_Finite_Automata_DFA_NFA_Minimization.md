# 🤖 Finite Automata, NFA to DFA, and Minimization

**Syllabus:** Deterministic Finite Automata (DFA), Non-deterministic Finite Automata (NFA), $\epsilon$-NFA, Subset construction, DFA minimization, Myhill-Nerode theorem, equivalence partitions, dead states.  
**GATE Weightage:** 2 – 4 Marks (Guaranteed High-Yield Area).

---

## 1. Formal Automata Models

A Finite Automaton is a 5-tuple $M = (Q, \Sigma, \delta, q_0, F)$:
* $Q$: Finite set of states.
* $\Sigma$: Finite alphabet of input symbols.
* $q_0 \in Q$: Start state.
* $F \subseteq Q$: Set of accepting / final states.
* **Transition Function $\delta$:**
  * **DFA:** $\delta: Q \times \Sigma \to Q$ *(Every state must have exactly one outgoing transition for every symbol)*.
  * **NFA:** $\delta: Q \times \Sigma \to 2^Q$ *(Zero, one, or multiple outgoing transitions per symbol)*.
  * **$\epsilon$-NFA:** $\delta: Q \times (\Sigma \cup \{\epsilon\}) \to 2^Q$.

> [!NOTE]
> **Expressive Power Equivalence:**
> $$\mathcal{L}(\text{DFA}) = \mathcal{L}(\text{NFA}) = \mathcal{L}(\epsilon\text{-NFA}) = \text{Regular Languages}$$
> Every NFA with $n$ states can be converted into an equivalent DFA with at most **$2^n$ states**.

---

## 2. Minimal DFA Design Patterns (Classic GATE Archetypes)

| Language over $\Sigma = \{a, b\}$ | Minimal DFA States | Description / Structure |
| :--- | :---: | :--- |
| **Starts with string $w$ ($|w| = k$)** | $k + 2$ | $k$ states for prefix, 1 accept state with self-loops, 1 dead/trap state |
| **Ends with string $w$ ($|w| = k$)** | $k + 1$ | $k$ states for prefix, 1 accept state with transitions back into prefix |
| **Contains substring $w$ ($|w| = k$)** | $k + 1$ | Accept state absorbs all subsequent symbols (self-loops) |
| **String length $|w| \equiv r \pmod m$** | $m$ | States labeled $0, 1, \dots, m-1$. State $r$ is accepting |
| **Binary number divisible by $m$** | $m$ | States $q_0, \dots, q_{m-1}$ where $\delta(q_i, b) = q_{(2i + b) \bmod m}$. State $q_0$ accept |
| **Number of $a$'s divisible by $m$ AND $b$'s divisible by $n$** | $m \times n$ | Cartesian product automaton of the two independent DFAs |
| **$k$-th symbol from the end is $a$** | **$2^k$** (DFA) / $k+1$ (NFA) | Exponential blowup when converting NFA to minimal DFA |

---

## 3. DFA Minimization: Equivalence Partitioning

To minimize a DFA with states $Q$ and final states $F$:
1. **Remove Unreachable States:** Eliminate any state that cannot be reached from start state $q_0$.
2. **0-Equivalence Partition ($\Pi_0$):** Separate into accepting and non-accepting sets:
   $$\Pi_0 = \{F, \; Q \setminus F\}$$
3. **$(k+1)$-Equivalence Partition ($\Pi_{k+1}$):**
   Two states $p, q$ belong to the same block in $\Pi_{k+1}$ if:
   * $p$ and $q$ belong to the same block in $\Pi_k$, AND
   * For every symbol $a \in \Sigma$, $\delta(p, a)$ and $\delta(q, a)$ belong to the same block in $\Pi_k$.
4. **Termination:** Stop when $\Pi_{k+1} = \Pi_k$. Each block in the final partition represents a single consolidated state in the minimal DFA.

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Theory of Computation - Complete DFA Series](https://www.youtube.com/playlist?list=PLC36xJ_K49bnhq7jVwE9t09y7-rLw7o2r)
* 📺 **GO Classes:** [DFA Minimization & Myhill-Nerode](https://www.youtube.com/playlist?list=PLIPZWVv6tLGYeWd3Kz6z-nSg5h9d4-c1X)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow DFA PYQs](https://gateoverflow.in/questions/theory-of-computation/finite-automata)
* 📚 **Standard Book:** Peter Linz, *Formal Languages and Automata*, Chapters 2 & 3.
