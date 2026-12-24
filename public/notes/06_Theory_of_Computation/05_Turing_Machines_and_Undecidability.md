# 🛑 Turing Machines and Undecidability

**Syllabus:** Turing Machines (TM), Recursive (Decidable) vs Recursively Enumerable (Semi-decidable) languages, Halting Problem, Reductions, Rice's Theorem (Part 1 and 2), Post Correspondence Problem (PCP), Decidability Table.  
**GATE Weightage:** 2 – 4 Marks.

---

## 1. Recursive (REC) vs Recursively Enumerable (RE)

* **Turing Machine:** Unbounded tape, read/write head moving in both directions ($L, R$).
* **Recursively Enumerable (RE / Type 0):**
  * Accepted by a Turing Machine (Halts and accepts on valid inputs; may halt and reject OR loop forever on invalid inputs).
  * Also called **Semi-Decidable** or Turing-Recognizable.
* **Recursive Languages (REC):**
  * Decided by a **Turing Machine that always halts** (Halts and accepts on valid inputs; halts and rejects on invalid inputs).
  * Also called **Decidable**.
* **Complementation Theorem:**
  $$L \text{ is Recursive} \iff L \text{ is RE AND } \overline{L} \text{ is RE}$$
  * If $L$ is RE and $\overline{L}$ is NOT RE $\implies L$ is strictly semi-decidable (e.g., Halting Problem).

---

## 2. The Halting Problem & Undecidability

* **Halting Problem ($HP$):** Given a TM $M$ and input $w$, does $M$ halt on $w$?
  * $HP$ is **Semi-decidable (RE), but Undecidable (NOT Recursive)**.
* **Diagonalization Language ($L_d$):**
  * $L_d = \{w_i \mid w_i \notin L(M_i)\}$
  * $L_d$ is **NOT even Recursively Enumerable (Non-RE)**!

---

## 3. Rice's Theorem

Used to immediately identify undecidable problems regarding Turing Machines:

### Rice's Theorem Part 1 (Undecidability of Non-Trivial Language Properties)
> Any **non-trivial semantic property** of the language recognized by a Turing Machine is **UNDECIDABLE**.

* **Semantic / Language Property:** A property that depends solely on the language $L(M)$, NOT on the internal machine structure (e.g., number of states, transitions).
* **Non-Trivial:** Holds for some Turing Machine languages, but not all.
* *Immediate Undecidable Examples:*
  - Is $L(M) = \emptyset$? $\to$ Undecidable.
  - Is $L(M)$ finite? $\to$ Undecidable.
  - Is $L(M)$ regular? $\to$ Undecidable.
  - Is $L(M) = \Sigma^*$? $\to$ Undecidable.

### Rice's Theorem Part 2 (Non-RE / Undecidable in the limit)
> If a property $P$ is non-monotonic, then the decision problem is **NOT even Recursively Enumerable (Non-RE)**.

---

## 4. Master Decidability Reference Table

| Question / Problem | Regular | DCFL | CFL | CSL | Recursive | RE |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Membership ($w \in L$)** | **D** | **D** | **D** | **D** | **D** | **U** |
| **Emptiness ($L = \emptyset$)** | **D** | **D** | **D** | **U** | **U** | **U** |
| **Finiteness ($|L| < \infty$)** | **D** | **D** | **D** | **U** | **U** | **U** |
| **Equivalence ($L_1 = L_2$)** | **D** | **D** | **U** | **U** | **U** | **U** |
| **Universality ($L = \Sigma^*$)** | **D** | **D** | **U** | **U** | **U** | **U** |
| **Regularity (Is $L$ regular?)** | **D** | **D** | **U** | **U** | **U** | **U** |

*(**D** = Decidable, **U** = Undecidable)*

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Turing Machines & Undecidability Series](https://www.youtube.com/playlist?list=PLC36xJ_K49bnhq7jVwE9t09y7-rLw7o2r)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Decidability Table & PYQs](https://gateoverflow.in/questions/theory-of-computation/turing-machine)
* 📚 **Standard Book:** Michael Sipser, *Introduction to the Theory of Computation*, Chapters 4 & 5.
