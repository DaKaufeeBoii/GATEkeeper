# ⚙ Intermediate Code Generation and Runtime Environments

**Syllabus:** Three-Address Code (3AC), Quadruples, Triples, Indirect triples, Directed Acyclic Graph (DAG) for expressions, Storage allocation, Activation records, Calling sequences, Parameter passing.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Three-Address Code (3AC) Representations

Three-Address Code is an intermediate representation where every instruction has at most one operator on the right-hand side:
$$x = y \text{ op } z \quad \text{or} \quad x = \text{op } y$$

### Representations of 3AC
1. **Quadruples:** A record with 4 fields: `(op, arg1, arg2, result)`.
   * Explicitly names temporary variables in the `result` field.
2. **Triples:** A record with 3 fields: `(op, arg1, arg2)`.
   * Does NOT use temporary variable names; references previous operations by their instruction array index `(0)`, `(1)`.
   * Disadvantage: Moving instructions during code optimization requires updating all array index pointers.
3. **Indirect Triples:** Keeps an array of pointers to triples, allowing instructions to be reordered without changing references inside triples.

---

## 2. Directed Acyclic Graphs (DAG) for Expressions

A DAG is an optimized syntax tree where common subexpressions are detected and shared as identical nodes with multiple incoming edges.
* Leaves represent variables or constants.
* Internal nodes represent operators.
* **Algorithm to count minimum nodes and edges:**
  Construct DAG incrementally bottom-up. Check if subexpression node already exists before creating a new one.

---

## 3. Runtime Storage Organization & Activation Records

```
High Memory
┌─────────────────────────┐
│          Stack          │   (Grows Downward)
│   (Activation Records)  │
│            ▼            │
├─────────────────────────┤
│            ▲            │
│          Heap           │   (Dynamic memory: malloc/new, grows upward)
├─────────────────────────┤
│       Static Data       │   (Global and static variables)
├─────────────────────────┤
│        Code / Text      │   (Read-only machine instructions)
└─────────────────────────┘
Low Memory
```

### Activation Record (Stack Frame) Fields
1. **Actual Parameters:** Arguments passed by caller.
2. **Return Value:** Value returned to caller.
3. **Control Link (Dynamic Link):** Pointer to the activation record of the **caller**. (Always points to caller's frame on stack).
4. **Access Link (Static Link):** Pointer to the activation record of the **lexically enclosing scope** (used in languages with nested procedures to access non-local variables).
5. **Saved Machine Status:** `PC`, general-purpose registers, condition codes.
6. **Local Variables:** Variables declared within the subroutine.
7. **Temporaries:** Space for intermediate expression evaluations.

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Intermediate Code Generation & Runtime Environments](https://www.youtube.com/playlist?list=PLC36xJ_K49bk8hWd6h85_m6bI7Jg25Dhr)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Runtime Environments](https://gateoverflow.in/questions/compiler-design/runtime-environment)
* 📚 **Standard Book:** Aho & Ullman, *Compilers (Dragon Book)*, Chapters 6 & 7.
