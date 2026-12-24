# ⚡ Code Optimization and Data Flow Analysis

**Syllabus:** Basic blocks and control flow graphs, Leader identification algorithm, Machine-independent code optimizations (Constant folding, Constant propagation, Dead code elimination, Common subexpression elimination, Strength reduction, Loop invariant code motion), Data flow analysis (Liveness analysis, Available expressions, Reaching definitions).  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Basic Blocks & Leader Identification

A **Basic Block** is a maximal sequence of consecutive three-address instructions that can be entered only at the first instruction and exited only at the last instruction (no branches in or out except at boundaries).

### Leader Identification Rules
An instruction $I$ is a **Leader** if:
1. It is the **very first instruction** of the program.
2. It is the **target of a conditional or unconditional jump/goto**.
3. It **immediately follows a conditional or unconditional jump/goto**.

*Each basic block starts at a leader and contains all subsequent instructions up to (but not including) the next leader, or the end of the program.*

---

## 2. Machine-Independent Optimization Techniques

1. **Constant Folding:** Evaluating operations with constant operands at compile time:
   `x = 3 + 5;` $\implies$ `x = 8;`
2. **Constant Propagation:** Replacing a variable with its known constant value:
   `x = 5; y = x * 2;` $\implies$ `x = 5; y = 10;`
3. **Common Subexpression Elimination (CSE):** Eliminating redundant re-computation of expressions whose operand values have not changed.
4. **Dead Code Elimination:** Removing instructions whose results are never subsequently read/used anywhere in the program.
5. **Loop-Invariant Code Motion (Code Hoisting):** Moving statements inside a loop whose operands never change across iterations to outside the loop header.
6. **Strength Reduction:** Replacing computationally expensive operations with cheaper ones:
   `x = y * 8;` $\implies$ `x = y << 3;` (or $x = y + y + y \dots$)

---

## 3. Data Flow Analysis & Liveness

* **Variable Liveness:** A variable $x$ is **live** at point $p$ if there exists an execution path starting at $p$ along which $x$ is used before being re-defined.
  * **Direction:** Backward data-flow analysis.
  * **Equation:**
    $$\text{IN}[B] = \text{USE}[B] \cup (\text{OUT}[B] \setminus \text{DEF}[B])$$
    $$\text{OUT}[B] = \bigcup_{S \in \text{succ}(B)} \text{IN}[S]$$
* **Register Allocation via Graph Coloring:**
  * Construct an **Interference Graph** where vertices are variables and an edge exists between two variables if they are simultaneously live.
  * The minimum number of CPU registers needed to hold variables without spilling equals the **Chromatic Number $\chi(G)$** of the interference graph.

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Code Optimization & Basic Blocks](https://www.youtube.com/playlist?list=PLC36xJ_K49bk8hWd6h85_m6bI7Jg25Dhr)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Code Optimization](https://gateoverflow.in/questions/compiler-design/code-optimization)
* 📚 **Standard Book:** Aho & Ullman, *Compilers (Dragon Book)*, Chapters 8 & 9.
