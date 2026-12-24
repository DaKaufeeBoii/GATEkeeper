# 📜 Regular Expressions and Regular Languages

**Syllabus:** Regular expressions, regular languages, algebraic identities, Arden's theorem, converting DFA to regular expression, regular grammars (left-linear, right-linear), homomorphism.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Regular Expression Identities

* $\emptyset + R = R$
* $\emptyset \cdot R = R \cdot \emptyset = \emptyset$
* $\epsilon \cdot R = R \cdot \epsilon = R$
* $\epsilon^* = \epsilon, \quad \emptyset^* = \epsilon$
* $R + R = R$ (Idempotence)
* $R^* R^* = R^*$
* $R R^* = R^* R = R^+$
* $(R^*)^* = R^*$
* $\epsilon + R R^* = \epsilon + R^* R = R^*$
* $(P + Q)^* = (P^* Q^*)^* = (P^* + Q^*)^* = P^*(Q P^*)^*$

---

## 2. Arden's Theorem

Let $P$ and $Q$ be two regular expressions over $\Sigma$. If $P$ does NOT contain the null string $\epsilon$, then the equation:
$$R = Q + RP$$
has a **unique solution** given by:
$$R = QP^*$$

*(If $P$ contains $\epsilon$, the solution exists but is NOT unique; $R = Q P^*$ is still a valid solution)*.

### Solving Automata Systems with Arden's
For each state $q_i$, express its incoming transitions:
$$q_i = \sum_{j} q_j \cdot a_{ji} + (\epsilon \text{ if } q_i \text{ is start state})$$
Use Gaussian elimination and Arden's theorem to solve for the final accepting states.

---

## 3. Regular Grammars (Type 3 in Chomsky Hierarchy)

* **Right-Linear Grammar:** All production rules are of the form:
  $$A \to w B \quad \text{or} \quad A \to w \quad (w \in \Sigma^*, A, B \in V)$$
* **Left-Linear Grammar:** All production rules are of the form:
  $$A \to B w \quad \text{or} \quad A \to w \quad (w \in \Sigma^*, A, B \in V)$$

> [!CAUTION]
> **Linear Grammar Hybrid Trap:**
> A grammar containing **both** right-linear rules (e.g., $S \to aA$) and left-linear rules (e.g., $A \to Ba$) in the same grammar is **NOT guaranteed to generate a regular language**! It is a general Context-Free Grammar (e.g., $S \to aSb \mid \epsilon$ is linear, but generates non-regular $\{a^n b^n\}$).

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Regular Expressions & Arden's Theorem](https://www.youtube.com/playlist?list=PLC36xJ_K49bnhq7jVwE9t09y7-rLw7o2r)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Regular Expressions](https://gateoverflow.in/questions/theory-of-computation/regular-expressions)
* 📚 **Standard Book:** Hopcroft & Ullman, *Automata Theory*, Chapter 3.
