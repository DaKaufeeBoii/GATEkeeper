# 🌲 Syntax Analysis and Parsers (LL and LR)

**Syllabus:** Context-free grammars for syntax, top-down parsing, recursive descent, LL(1) parsers, FIRST and FOLLOW, bottom-up parsing, shift-reduce parsers, LR(0), SLR(1), LALR(1), CLR(1), parsing table conflicts.  
**GATE Weightage:** 2 – 4 Marks (Guaranteed High-Yield Topic).

---

## 1. FIRST and FOLLOW Computation

### Rules for $\text{FIRST}(\alpha)$:
1. If $X$ is a terminal, $\text{FIRST}(X) = \{X\}$.
2. If $X \to \epsilon$, then $\epsilon \in \text{FIRST}(X)$.
3. If $X \to Y_1 Y_2 \dots Y_k$:
   * Add $\text{FIRST}(Y_1) \setminus \{\epsilon\}$ to $\text{FIRST}(X)$.
   * If $\epsilon \in \text{FIRST}(Y_1)$, add $\text{FIRST}(Y_2) \setminus \{\epsilon\}$, and so on.
   * If $\epsilon \in \text{FIRST}(Y_i)$ for all $1 \le i \le k$, then add $\epsilon$ to $\text{FIRST}(X)$.

### Rules for $\text{FOLLOW}(A)$ (Only for Non-Terminals):
1. For start symbol $S$, add $\$$ (end-of-input marker) to $\text{FOLLOW}(S)$.
2. If $A \to \alpha B \beta$:
   * Add everything in $\text{FIRST}(\beta) \setminus \{\epsilon\}$ to $\text{FOLLOW}(B)$.
3. If $A \to \alpha B$ OR $A \to \alpha B \beta$ where $\epsilon \in \text{FIRST}(\beta)$:
   * Add everything in $\text{FOLLOW}(A)$ to $\text{FOLLOW}(B)$.
   *(Note: $\epsilon$ NEVER appears in any FOLLOW set!)*

---

## 2. LL(1) Parsing & Necessary Conditions

A grammar is **LL(1)** (Left-to-right scan, Leftmost derivation, 1 lookahead symbol) if and only if for every non-terminal $A$ with multiple productions $A \to \alpha_1 \mid \alpha_2 \mid \dots \mid \alpha_n$:
1. $\text{FIRST}(\alpha_i) \cap \text{FIRST}(\alpha_j) = \emptyset$ for all $i \ne j$.
2. At most one $\alpha_i$ can derive $\epsilon$.
3. If $\alpha_i \Rightarrow^* \epsilon$, then $\text{FIRST}(\alpha_j) \cap \text{FOLLOW}(A) = \emptyset$ for all $j \ne i$.

> [!WARNING]
> **Instant Disqualifiers for LL(1):**
> 1. Any **Ambiguous Grammar** can NEVER be LL(1) (or LR(k)).
> 2. Any grammar with **Left Recursion** ($A \to A\alpha$) can NEVER be LL(1).
> 3. Any grammar requiring **Left Factoring** (common prefixes in alternatives) is NOT LL(1).

---

## 3. LR Parsers Hierarchy & State Power

```
  ┌─────────────────────────────────────────────────────────────┐
  │                           CLR(1)                            │
  │     ┌─────────────────────────────────────────────────┐     │
  │     │                     LALR(1)                     │     │
  │     │     ┌─────────────────────────────────────┐     │     │
  │     │     │               SLR(1)                │     │     │
  │     │     │     ┌─────────────────────────┐     │     │     │
  │     │     │     │          LR(0)          │     │     │     │
  │     │     │     └─────────────────────────┘     │     │     │
  │     │     └─────────────────────────────────────┘     │     │
  │     └─────────────────────────────────────────────────┘     │
  └─────────────────────────────────────────────────────────────┘
  Power: LR(0) < SLR(1) < LALR(1) < CLR(1)
```

| Parser Type | Item Format | Reduce Action Placed In | Total Number of States |
| :--- | :---: | :--- | :---: |
| **LR(0)** | $[A \to \alpha \cdot \beta]$ | In **ALL terminal columns** of the state's row | $N$ |
| **SLR(1)** | $[A \to \alpha \cdot \beta]$ | Only in columns belonging to **$\text{FOLLOW}(A)$** | $N$ |
| **LALR(1)** | $[A \to \alpha \cdot \beta, a]$ | Only in lookahead $a$ (States with same core are merged) | **$N$** |
| **CLR(1)** | $[A \to \alpha \cdot \beta, a]$ | Only in lookahead $a$ | **$M \ge N$** (Much larger table) |

### Conflict Rules
* **Shift-Reduce (SR) Conflict:** State contains $[A \to \alpha \cdot a \beta]$ and $[B \to \gamma \cdot]$ where symbol $a$ requires both shift and reduce actions.
* **Reduce-Reduce (RR) Conflict:** State contains $[A \to \alpha \cdot]$ and $[B \to \beta \cdot]$ competing for reduction on the same lookahead symbol.
* **State Merging in LALR(1):** Merging states of CLR(1) that share the same LR(0) core can **NEVER produce an SR conflict**, but can potentially introduce **RR conflicts**!

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Complete Compiler Design - Parsing Tables](https://www.youtube.com/playlist?list=PLC36xJ_K49bk8hWd6h85_m6bI7Jg25Dhr)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow LR Parsers](https://gateoverflow.in/questions/compiler-design/parsers)
* 📚 **Standard Book:** Aho & Ullman, *Compilers (Dragon Book)*, Chapter 4.
