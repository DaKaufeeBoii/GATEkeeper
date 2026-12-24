# 🗃 SQL: DDL, DML, and Advanced Nested Queries

**Syllabus:** SQL syntax, DDL (`CREATE`, `ALTER`, `DROP`), DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), Integrity constraints, Aggregate functions, `GROUP BY`, `HAVING`, Nested subqueries, Correlated subqueries, Set operations, Joins, Three-valued logic and `NULL` handling.  
**GATE Weightage:** 2 – 3 Marks.

---

## 1. SQL Query Evaluation Order (Conceptual Pipeline)

A standard SQL query is evaluated logically in this strict sequence:

```
1. FROM / JOIN     (Forms Cartesian product & join conditions)
       │
       ▼
2. WHERE           (Filters individual rows before grouping)
       │
       ▼
3. GROUP BY        (Partitions rows into groups)
       │
       ▼
4. HAVING          (Filters aggregated groups)
       │
       ▼
5. SELECT          (Evaluates expressions & projections)
       │
       ▼
6. DISTINCT        (Eliminates duplicate output rows)
       │
       ▼
7. ORDER BY        (Sorts final result set)
       │
       ▼
8. LIMIT / OFFSET  (Paginates output)
```

> [!WARNING]
> **WHERE vs HAVING Rule in GATE:**
> - `WHERE` filters individual rows **before** aggregation. Aggregate functions (`COUNT`, `SUM`, `AVG`) are **NEVER allowed in the WHERE clause**!
> - `HAVING` filters group rows **after** aggregation. Only aggregated expressions or attributes listed in the `GROUP BY` clause can appear in `HAVING`.

---

## 2. Nested and Correlated Subqueries

* **Independent Nested Subquery:** Inner query executes **once**, and its scalar or set result is passed to the outer query:
  ```sql
  SELECT name FROM Employee 
  WHERE salary > (SELECT AVG(salary) FROM Employee);
  ```
* **Correlated Subquery:** Inner query references an attribute from the outer query relation (evaluated **once per row** of the outer relation):
  ```sql
  SELECT E.name FROM Employee E 
  WHERE E.salary > (SELECT AVG(salary) FROM Employee WHERE dept_id = E.dept_id);
  ```

### Subquery Operators
* `IN / NOT IN`: Set membership.
  * *Trap with NULLs:* `x NOT IN (1, 2, NULL)` evaluates to `UNKNOWN` for any $x$, returning **zero rows**!
* `EXISTS / NOT EXISTS`: Tests whether inner query returns at least one tuple (True if count $> 0$).
* `> ALL (subquery)`: Greater than the maximum value returned by subquery.
* `> ANY (subquery)`: Greater than the minimum value returned by subquery.

---

## 3. Three-Valued Logic and `NULL` Handling

In SQL, comparisons with `NULL` evaluate to `UNKNOWN` (not True, not False):
* `NULL = NULL` $\implies$ **UNKNOWN**.
* `NULL <> 5` $\implies$ **UNKNOWN**.
* Correct comparison syntax: `WHERE attribute IS NULL` or `WHERE attribute IS NOT NULL`.

### Aggregates with NULLs:
* `COUNT(*)` counts **all rows**, including those with `NULL` values.
* `COUNT(attribute)` counts only rows where `attribute IS NOT NULL`.
* `SUM`, `AVG`, `MIN`, `MAX` automatically **ignore all NULL values**. If all rows are `NULL`, `SUM/AVG` return `NULL` (except `COUNT`, which returns `0`).

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [SQL Complete Crash Course for GATE](https://www.youtube.com/playlist?list=PLC36xJ_K49bm8T7yFw_aFmR2t7f_xS5b8)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow SQL Queries](https://gateoverflow.in/questions/databases/sql)
* 📚 **Standard Book:** Silberschatz & Korth, *Database System Concepts*, Chapters 3 & 4.
