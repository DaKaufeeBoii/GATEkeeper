# 📐 Relational Algebra and Tuple Relational Calculus

**Syllabus:** Relational algebra fundamental operations (Selection, Projection, Union, Set difference, Cartesian product, Rename), Derived operations (Set intersection, Natural join, Theta join, Division), Tuple Relational Calculus (TRC), Domain Relational Calculus (DRC), Expressive power, Safety of expressions.  
**GATE Weightage:** 2 – 3 Marks.

---

## 1. Fundamental Relational Algebra Operators

1. **Selection ($\sigma_p(R)$):** Filters rows satisfying predicate $p$.
   * Commutative: $\sigma_{p_1}(\sigma_{p_2}(R)) = \sigma_{p_2}(\sigma_{p_1}(R))$.
2. **Projection ($\pi_{A_1, \dots, A_k}(R)$):** Filters columns. **Automatically eliminates duplicate rows** in pure relational algebra.
3. **Cartesian Product ($R \times S$):** Pairs every tuple in $R$ with every tuple in $S$.
   * Tuples $= |R| \times |S|$, Degree $= \text{deg}(R) + \text{deg}(S)$.
4. **Union ($R \cup S$) & Set Difference ($R - S$):** Requires $R$ and $S$ to be **Union Compatible** (same degree and compatible domain types).
5. **Rename ($\rho_{S(B_1, \dots, B_n)}(R)$):** Renames relation or attributes.

---

## 2. Derived Relational Algebra Operators

* **Natural Join ($R \bowtie S$):** Cartesian product followed by equality selection on all identically named common attributes, projecting out redundant duplicate columns:
  $$R \bowtie S = \pi_{\text{Attrs}} (\sigma_{R.A_1 = S.A_1 \land \dots}(R \times S))$$
* **Division Operator ($R \div S$):** "Find entities associated with **ALL** items in $S$".
  * Let $R(A, B)$ and $S(B)$.
  * $R \div S$ returns tuples $a \in \pi_A(R)$ such that for every $b \in S$, $(a, b) \in R$.
  * Algebraic formula:
    $$R \div S = \pi_A(R) - \pi_A((\pi_A(R) \times S) - R)$$

---

## 3. Tuple Relational Calculus (TRC)

Non-procedural declarative query language of the form:
$$\{ t \mid P(t) \}$$
*(Set of all tuples $t$ such that formula $P(t)$ is true)*.

* **Existential Quantifier ($\exists$):** "There exists" (Corresponds to joins / subqueries).
* **Universal Quantifier ($\forall$):** "For all" (Corresponds to division operator $\div$).
  * Identity: $\forall t (P(t)) \equiv \neg \exists t (\neg P(t))$.
* **Safe Expression:** An expression is safe if every tuple returned belongs to the active domain (constants appearing in formula or database relations). Unsafe expressions can produce infinite relations (e.g., $\{t \mid \neg(R(t))\}$).

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Relational Algebra & Tuple Calculus Series](https://www.youtube.com/playlist?list=PLC36xJ_K49bm8T7yFw_aFmR2t7f_xS5b8)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Relational Algebra](https://gateoverflow.in/questions/databases/relational-algebra)
* 📚 **Standard Book:** Silberschatz & Korth, *Database System Concepts*, Chapter 6.
