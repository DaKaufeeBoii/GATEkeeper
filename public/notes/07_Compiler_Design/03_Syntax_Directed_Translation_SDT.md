# 📐 Syntax-Directed Translation (SDT)

**Syllabus:** Syntax-Directed Definitions (SDD), Synthesized attributes, Inherited attributes, S-attributed definitions, L-attributed definitions, Annotated parse trees, Translation schemes.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Attributes: Synthesized vs Inherited

* **Synthesized Attribute:** Value at a parse tree node $N$ is computed strictly from the attribute values of its **children** (and possibly from constants or $N$ itself).
  * Evaluated naturally via a **bottom-up post-order traversal**.
* **Inherited Attribute:** Value at a parse tree node $N$ is computed from the attribute values of its **parent, siblings, or itself**.
  * Used for tracking scope, data types in declarations (e.g., `int x, y, z;` passing `int` to identifiers).

---

## 2. S-Attributed vs L-Attributed Definitions

| Feature | S-Attributed Definition | L-Attributed Definition |
| :--- | :--- | :--- |
| **Attributes Allowed** | **Only Synthesized attributes** | Both Synthesized and **Restricted Inherited** attributes |
| **Dependency Restriction** | Information flows strictly upward from leaves to root. | Information flows upward or from **left-to-right** among siblings. |
| **Inherited Dependency** | None | For $A \to X_1 X_2 \dots X_n$, inherited attribute of $X_j$ can depend only on parent $A$ and left siblings $X_1, \dots, X_{j-1}$. |
| **Evaluation Strategy** | Bottom-up during LR parsing (at reduction time). | Top-down during depth-first left-to-right traversal. |
| **Subsetting** | Every S-attributed definition is automatically **L-attributed** ($S \subset L$). | An L-attributed definition is S-attributed $\iff$ it has no inherited attributes. |

---

## 3. Translation Schemes (SDTS)

An SDTS is a CFG with **semantic actions** embedded directly inside production bodies:
$$E \to E_1 + T \; \{ \text{print}('+'); \}$$
* **S-Attributed SDTS:** All semantic actions are placed at the **extreme right end** of every production body. Evaluated seamlessly during bottom-up LR parser reductions.
* **Postfix Translation Scheme:** When semantic actions only execute print or emit calls at the extreme end of productions, the printed output produces a postfix expression.

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Syntax Directed Translation Masterclass](https://www.youtube.com/playlist?list=PLC36xJ_K49bk8hWd6h85_m6bI7Jg25Dhr)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow SDT PYQs](https://gateoverflow.in/questions/compiler-design/syntax-directed-translation)
* 📚 **Standard Book:** Aho & Ullman, *Compilers (Dragon Book)*, Chapter 5.
