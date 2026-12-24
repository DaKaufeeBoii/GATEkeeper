# 🗺 Entity-Relationship (ER) Model and Relational Model

**Syllabus:** ER modeling, Entity sets, Attributes, Weak entity sets, Cardinality ratios, Participation constraints, Converting ER diagrams to tables (minimization rules), Keys (Super, Candidate, Primary, Alternate, Foreign), Referential integrity constraints.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. ER Diagram Components

* **Strong Entity:** Has a primary key (Represented by single rectangle).
* **Weak Entity:** Does NOT have sufficient attributes to form a primary key (Double rectangle).
  * Requires an **Identifying Relationship** (Double diamond) with a strong owner entity.
  * Primary key of weak entity $=$ Primary key of owner entity $+$ Partial Discriminator key (dashed underline).
* **Attributes:**
  * Simple vs Composite (e.g., `Name` $\to$ `First_Name`, `Last_Name`).
  * Single-valued vs Multi-valued (Double ellipse; converted to separate table).
  * Derived (Dashed ellipse; computed dynamically e.g. `Age` from `DOB`).

---

## 2. Converting ER Diagrams to Tables (Table Minimization)

Rules for minimum relational tables required:

1. **Many-to-Many ($M:N$) Relationship:**
   * Requires **3 tables**: One for Entity $A$, one for Entity $B$, and a third junction table for the relationship containing $(PK_A, PK_B)$.
2. **One-to-Many ($1:N$) Relationship:**
   * Can be merged into **2 tables**: Add primary key of the "1" side as a foreign key into the "N" side table.
   * *Total participation on "N" side:* Foreign key can be non-null.
3. **One-to-One ($1:1$) Relationship:**
   * **Both Partial:** 2 tables (Place FK in either table, nullable).
   * **One Side Total, One Side Partial:** 2 tables (Place FK inside the total participation side to avoid nulls).
   * **Both Total Participation:** **1 single merged table** combining all attributes!
4. **Multi-valued Attributes:**
   * Always requires a **separate table** containing $(\text{Primary Key of Entity}, \text{Multi-valued Attribute})$.
5. **Weak Entity:**
   * Always merged directly with its identifying relationship (Never create a separate table for identifying relationship).

---

## 3. Database Keys Hierarchy

$$\text{Primary Key} \subseteq \text{Candidate Key} \subseteq \text{Super Key}$$

* **Super Key:** A set of attributes that uniquely identifies each tuple in a relation.
* **Candidate Key:** A **minimal Super Key** (no proper subset is a super key).
* **Primary Key:** One candidate key chosen by the database designer.
* **Alternate Key:** Candidate keys not chosen as primary key.
* **Foreign Key:** An attribute (or set of attributes) in table $R_1$ that references the primary key of table $R_2$. Enforces **Referential Integrity**:
  * Value of foreign key must either match an existing primary key value in referenced table, OR be `NULL`.
  * Actions on violation: `ON DELETE CASCADE`, `ON DELETE SET NULL`, `ON DELETE NO ACTION`.

---

## 🔗 Curated Online Resources
* 📺 **Sanchit Jain (Knowledge Gate):** [ER Model & Table Minimization](https://www.youtube.com/results?search_query=sanchit+jain+er+model)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow ER Modeling](https://gateoverflow.in/questions/databases/er-model)
* 📚 **Standard Book:** Silberschatz & Korth, *Database System Concepts*, Chapters 2 & 6.
