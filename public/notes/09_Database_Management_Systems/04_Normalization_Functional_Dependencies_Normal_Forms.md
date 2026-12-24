# ⚖ Normalization, Functional Dependencies, and Normal Forms

**Syllabus:** Functional Dependencies (FD), Armstrong's Axioms, Attribute Closure ($X^+$), Candidate Key identification, Canonical Cover, Normal Forms (1NF, 2NF, 3NF, BCNF), Lossless join decomposition, Dependency preservation decomposition.  
**GATE Weightage:** 2 – 4 Marks (Guaranteed High-Yield Topic).

---

## 1. Functional Dependencies & Attribute Closure

An FD $X \to Y$ asserts that whenever two tuples agree on attribute values $X$, they must also agree on values $Y$.
* **Armstrong's Axioms (Sound and Complete):**
  1. **Reflexivity:** If $Y \subseteq X$, then $X \to Y$ (Trivial FD).
  2. **Augmentation:** If $X \to Y$, then $XZ \to YZ$.
  3. **Transitivity:** If $X \to Y$ and $Y \to Z$, then $X \to Z$.
  * *Derived rules:* Union ($X \to Y, X \to Z \implies X \to YZ$), Decomposition ($X \to YZ \implies X \to Y, X \to Z$), Pseudo-transitivity.
* **Attribute Closure ($X^+$):** Set of all attributes functionally determined by $X$ under FD set $F$.
* **Candidate Key Test:** $K$ is a candidate key of $R$ if:
  1. $K^+ = R$ (Superkey property), AND
  2. No proper subset $K' \subset K$ has $(K')^+ = R$ (Minimality).

---

## 2. Canonical (Minimal) Cover Algorithm

A minimal cover $F_c$ is an equivalent set of FDs with zero redundancy:
1. **Singleton RHS:** Decompose all FDs such that each right-hand side has exactly 1 attribute ($X \to YZ \implies X \to Y, X \to Z$).
2. **Remove Extraneous LHS Attributes:** For each $X \to A$, if $B \in X$ can be removed without altering closure ($A \in (X \setminus \{B\})_F^+$), replace with $(X \setminus \{B\}) \to A$.
3. **Remove Redundant FDs:** For each FD $f \in F$, if $f$ can be derived from $F \setminus \{f\}$, delete $f$.

---

## 3. Normal Forms Comparison Matrix

Let prime attributes be attributes belonging to **any** candidate key; non-prime attributes belong to no candidate key.

| Normal Form | Formal Definition / Violation Condition | Redundancy Level | Dependency Preservation Guaranteed? |
| :--- | :--- | :--- | :---: |
| **1NF** | Attribute values must be atomic (no repeating groups/multivalued sets). | High | Yes |
| **2NF** | In 1NF and **no Partial Dependency**: No proper subset of any candidate key determines a non-prime attribute. | Moderate | Yes |
| **3NF** | In 2NF and **no Transitive Dependency**: For every non-trivial $X \to Y$, either **$X$ is a Superkey** OR **$Y$ is a Prime Attribute**. | Low | **YES** |
| **BCNF** | For every non-trivial $X \to Y$, **$X$ must be a Superkey**. | **Zero FD Redundancy** | **NO** (Not always achievable with lossless join) |

```
                       ┌─────────────────────────┐
                       │          1 NF           │
                       │   ┌─────────────────┐   │
                       │   │      2 NF       │   │
                       │   │   ┌─────────┐   │   │
                       │   │   │  3 NF   │   │   │
                       │   │   │   ┌───┐ │   │   │
                       │   │   │   │BC │ │   │   │
                       │   │   │   │NF │ │   │   │
                       │   │   │   └───┘ │   │   │
                       │   │   └─────────┘   │   │
                       │   └─────────────────┘   │
                       └─────────────────────────┘
```

---

## 4. Decomposition Properties

When decomposing relation $R$ into $R_1, R_2, \dots, R_k$:

### 1. Lossless (Non-additive) Join Decomposition
Guarantees $R_1 \bowtie R_2 = R$ (No spurious tuples generated).
* **Binary Decomposition Test ($R \to R_1, R_2$):**
  Decomposition is lossless if and only if their common attribute is a superkey of at least one of the relations:
  $$(R_1 \cap R_2) \to R_1 \quad \text{OR} \quad (R_1 \cap R_2) \to R_2$$

### 2. Dependency Preservation
Every original functional dependency $X \to Y \in F$ can be verified directly within individual decomposed relations without computing joins:
$$(F_1 \cup F_2 \cup \dots \cup F_k)^+ = F^+$$

---

## 🔗 Curated Online Resources
* 📺 **Sanchit Jain / Amit Khurana:** [Normalization, 3NF & BCNF Masterclass](https://www.youtube.com/playlist?list=PLC36xJ_K49bm8T7yFw_aFmR2t7f_xS5b8)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Normalization](https://gateoverflow.in/questions/databases/normalization)
* 📚 **Standard Book:** Silberschatz & Korth, *Database System Concepts*, Chapter 7.
