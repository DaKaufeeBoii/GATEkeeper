# 📊 Pumping Lemma and Closure Properties Matrix

**Syllabus:** Pumping lemma for regular languages, Pumping lemma for CFLs, Closure properties of Regular, DCFL, CFL, CSL, Recursive, and Recursively Enumerable languages.  
**GATE Weightage:** 2 – 3 Marks (Guaranteed Question every year).

---

## 1. Pumping Lemma for Regular Languages

Used exclusively to **disprove** regularity (proof by contradiction).

> If $L$ is regular, there exists a constant $p \ge 1$ (pumping length) such that any string $w \in L$ with $|w| \ge p$ can be written as $w = xyz$ satisfying:
> 1. $|y| \ge 1$ (Non-empty pump)
> 2. $|xy| \le p$ (Pump lies within the first $p$ symbols)
> 3. $\forall i \ge 0, \; x y^i z \in L$

### Standard Non-Regular Languages
* $\{a^n b^n \mid n \ge 0\}$ (Requires unbounded memory to count)
* $\{w w \mid w \in \{a, b\}^*\}$
* $\{a^{n^2} \mid n \ge 1\}$ or $\{a^p \mid p \text{ is prime}\}$ (Gaps between strings grow unboundedly)
* $\{a^n b^m \mid n > m\}$

---

## 2. Definitive Closure Properties Matrix

| Operation | Regular | DCFL | CFL | CSL | Recursive (REC) | RE (Type 0) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Union ($L_1 \cup L_2$)** | **YES** | **NO** | **YES** | **YES** | **YES** | **YES** |
| **Intersection ($L_1 \cap L_2$)** | **YES** | **NO** | **NO** | **YES** | **YES** | **YES** |
| **Complement ($\overline{L}$)** | **YES** | **YES** | **NO** | **YES** | **YES** | **NO** |
| **Concatenation ($L_1 L_2$)** | **YES** | **NO** | **YES** | **YES** | **YES** | **YES** |
| **Kleene Star ($L^*$)** | **YES** | **NO** | **YES** | **YES** | **YES** | **YES** |
| **Intersection with Regular** | **YES** | **YES** | **YES** | **YES** | **YES** | **YES** |
| **Reversal ($L^R$)** | **YES** | **NO** | **YES** | **YES** | **YES** | **YES** |
| **Homomorphism** | **YES** | **NO** | **YES** | **NO** | **NO** | **YES** |
| **Inverse Homomorphism** | **YES** | **YES** | **YES** | **YES** | **YES** | **YES** |

### Crucial Insights to Memorize for GATE
* **Regular Languages** are closed under **EVERY standard operation**!
* **DCFLs** are closed under **Complement**, but NOT under Union or Intersection.
* **CFLs** are NOT closed under Intersection or Complement (counterexample: $L_1 = \{a^n b^n c^m\}, L_2 = \{a^m b^n c^n\} \implies L_1 \cap L_2 = \{a^n b^n c^n\}$, which is not CFL).
* If $L_1$ is CFL and $R$ is Regular $\implies L_1 \cap R$ is **guaranteed to be CFL**!

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Closure Properties of Languages (Master Table)](https://www.youtube.com/playlist?list=PLC36xJ_K49bnhq7jVwE9t09y7-rLw7o2r)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Closure Properties](https://gateoverflow.in/questions/theory-of-computation/closure-properties)
* 📚 **Standard Book:** Michael Sipser, *Introduction to the Theory of Computation*, Chapter 1 & 2.
