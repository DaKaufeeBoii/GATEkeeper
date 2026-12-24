# ⚙ Subject 07: Compiler Design

**GATE Weightage:** ~4 – 6 Marks (Very High ROI, Short Syllabus)  
**Standard Textbook:** *Compilers: Principles, Techniques, and Tools (The Dragon Book)* – Aho, Lam, Sethi, Ullman

---

## 🗺 Module Breakdown & Direct Links

1. [01_Lexical_Analysis_and_Tokens.md](file:///D:/Kaufee/padhai/GATE/notes/07_Compiler_Design/01_Lexical_Analysis_and_Tokens.md)
   * Tokens, Patterns, and Lexemes definitions.
   * Longest Match (Maximal Munch) and Rule Priority rules.
   * Lexical errors, Input buffering, Token counting problems.

2. [02_Syntax_Analysis_LL_LR_Parsers.md](file:///D:/Kaufee/padhai/GATE/notes/07_Compiler_Design/02_Syntax_Analysis_LL_LR_Parsers.md)
   * Role of parser, Top-Down vs Bottom-Up parsing hierarchy.
   * FIRST and FOLLOW computation algorithms.
   * LL(1) parsing table construction, conditions for a grammar to be LL(1), handling Left Recursion & Left Factoring.
   * Bottom-Up LR Parsing: LR(0), SLR(1), LALR(1), CLR(1).
   * Canonical collection of items, Shift-Reduce (SR) and Reduce-Reduce (RR) conflicts.
   * Operator Precedence Parsing.

3. [03_Syntax_Directed_Translation_SDT.md](file:///D:/Kaufee/padhai/GATE/notes/07_Compiler_Design/03_Syntax_Directed_Translation_SDT.md)
   * Syntax-Directed Definitions (SDD) vs Syntax-Directed Translation schemes (SDTS).
   * Synthesized Attributes vs Inherited Attributes.
   * S-Attributed definitions (Bottom-up evaluation, post-order traversal).
   * L-Attributed definitions (Left-to-right evaluation, DFS traversal).
   * Semantic action positions and intermediate value passing.

4. [04_Intermediate_Code_Generation_and_Runtime_Environments.md](file:///D:/Kaufee/padhai/GATE/notes/07_Compiler_Design/04_Intermediate_Code_Generation_and_Runtime_Environments.md)
   * Three-Address Code (3AC): Quadruples, Triples, Indirect Triples.
   * Syntax Trees and Directed Acyclic Graphs (DAG) for expressions.
   * Storage organization: Static, Stack, Heap allocation.
   * Activation records (Stack frames), Access links, Control links, Calling sequences.

5. [05_Code_Optimization_and_Data_Flow_Analysis.md](file:///D:/Kaufee/padhai/GATE/notes/07_Compiler_Design/05_Code_Optimization_and_Data_Flow_Analysis.md)
   * Basic blocks and Flow graphs (Leader identification algorithm).
   * Machine-independent optimizations: Common Subexpression Elimination, Dead Code Elimination, Constant Propagation, Constant Folding, Loop Invariant Code Motion, Strength Reduction.
   * Data Flow Analysis: Liveness analysis, Reaching definitions, Available expressions.
