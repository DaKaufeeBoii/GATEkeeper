# ⚙ Subject 06: Theory of Computation (TOC)

**GATE Weightage:** ~7 – 9 Marks (Formal, Highly Theoretical, High-Scoring)  
**Standard Textbooks:**
* *Introduction to Automata Theory, Languages, and Computation* – Hopcroft, Motwani, Ullman
* *An Introduction to Formal Languages and Automata* – Peter Linz
* *Introduction to the Theory of Computation* – Michael Sipser

---

## 🗺 Module Breakdown & Direct Links

1. [01_Finite_Automata_DFA_NFA_Minimization.md](file:///D:/Kaufee/padhai/GATE/notes/06_Theory_of_Computation/01_Finite_Automata_DFA_NFA_Minimization.md)
   * Formal 5-tuple definition of DFA, NFA, $\epsilon$-NFA.
   * Equivalence of DFA and NFA, Subset construction ($2^Q$ power-set construction).
   * DFA State Minimization using Myhill-Nerode table filling algorithm and equivalence partitioning.
   * Minimal DFA design patterns (modulo counting, substrings, prefixes, suffixes).

2. [02_Regular_Expressions_and_Regular_Languages.md](file:///D:/Kaufee/padhai/GATE/notes/06_Theory_of_Computation/02_Regular_Expressions_and_Regular_Languages.md)
   * Regular expression syntax, operator precedence, identities.
   * Arden's Theorem ($R = Q + RP \implies R = QP^*$).
   * Regular Grammars: Right-linear and Left-linear grammars.
   * Homomorphism and Inverse Homomorphism of regular languages.

3. [03_Context_Free_Grammars_and_Pushdown_Automata.md](file:///D:/Kaufee/padhai/GATE/notes/06_Theory_of_Computation/03_Context_Free_Grammars_and_Pushdown_Automata.md)
   * Context-Free Grammars (CFG), Derivation trees, Leftmost & Rightmost derivations.
   * Ambiguity in CFGs, Inherently ambiguous languages.
   * Simplification of CFGs (Useless symbols, $\epsilon$-productions, unit productions).
   * Chomsky Normal Form (CNF) and Greibach Normal Form (GNF).
   * Pushdown Automata (PDA): Acceptance by empty store vs final state.
   * Deterministic PDA (DPDA) vs Non-deterministic PDA (NPDA) — DPDA $\subset$ NPDA.

4. [04_Pumping_Lemma_and_Closure_Properties.md](file:///D:/Kaufee/padhai/GATE/notes/06_Theory_of_Computation/04_Pumping_Lemma_and_Closure_Properties.md)
   * Pumping Lemma for Regular Languages ($w = xyz$).
   * Pumping Lemma for Context-Free Languages ($w = uvxyz$).
   * Comprehensive Closure Property Matrix across all language families (Regular, DCFL, CFL, CSL, REC, RE).

5. [05_Turing_Machines_and_Undecidability.md](file:///D:/Kaufee/padhai/GATE/notes/06_Theory_of_Computation/05_Turing_Machines_and_Undecidability.md)
   * Standard Turing Machine (TM) definition, transitions, configurations.
   * Recursive (REC) vs Recursively Enumerable (RE) languages.
   * Halting Problem of Turing Machines, Undecidability proofs via reduction.
   * Rice's Theorem (Part 1 and Part 2) for language properties of Turing machines.
   * Post Correspondence Problem (PCP) and Modified PCP (MPCP).
   * Comprehensive Decidability Matrix for all grammar/automata classes.
