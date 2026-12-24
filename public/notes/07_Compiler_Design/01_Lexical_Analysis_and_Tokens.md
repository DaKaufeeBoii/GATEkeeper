# 🔍 Lexical Analysis and Token Identification

**Syllabus:** Role of lexical analyzer, tokens, patterns, lexemes, regular expressions to DFA translation, longest match principle, rule priority, lexical errors, counting tokens.  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Tokens, Patterns, and Lexemes

* **Token:** Abstract category/symbol recognized by the lexical analyzer (e.g., `id`, `num`, `if`, `relop`). Sent as output to parser.
* **Lexeme:** Concrete sequence of characters in the source code matching the pattern of a token (e.g., `count`, `3.14`, `if`, `<=`).
* **Pattern:** Rule (specified by a regular expression) describing the set of lexemes that form a token.

### Disambiguation Rules
1. **Longest Match (Maximal Munch):** The lexical analyzer always chooses the longest prefix of remaining input that matches any token pattern.
   * *Example:* `i+++++j` is parsed as `i ++ ++ + j` (not `i + + + + + j`).
   * *Example:* `printf("Hello");` $\to$ `"Hello"` is treated as a single string literal token, not broken down.
2. **Rule Priority:** If a lexeme matches multiple patterns (e.g., keyword `if` also matches identifier pattern `[a-zA-Z_][a-zA-Z0-9_]*`), the rule listed first (keywords over identifiers) takes precedence.

---

## 2. Counting Tokens in C Code (Classic GATE Problem)

To count tokens accurately in a C snippet:
1. Ignore comments (`/* ... */` and `// ...`) and extra whitespace.
2. Count each keyword, identifier, constant, string literal, and operator/punctuation as exactly **1 token**.
3. **Compound Operators:** Treat compound tokens as single tokens (e.g., `++`, `--`, `<=`, `==`, `!=`, `->`, `&&`, `||`).
4. **Parentheses & Braces:** Every opening and closing parenthesis, bracket, or brace counts as an **individual token** (`(`, `)`, `{`, `}`, `[`, `]` are 1 token each).
5. **Semicolon `;`:** Counts as 1 token.

### Worked Example:
```c
int max(int x, int y) { return (x > y) ? x : y; }
```
* `int` (1), `max` (2), `(` (3), `int` (4), `x` (5), `,` (6), `int` (7), `y` (8), `)` (9), `{` (10),
* `return` (11), `(` (12), `x` (13), `>` (14), `y` (15), `)` (16), `?` (17), `x` (18), `:` (19), `y` (20), `;` (21), `}` (22).
* **Total Tokens = 22**.

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Lexical Analysis & Token Counting](https://www.youtube.com/playlist?list=PLC36xJ_K49bk8hWd6h85_m6bI7Jg25Dhr)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Lexical Analysis](https://gateoverflow.in/questions/compiler-design/lexical-analysis)
* 📚 **Standard Book:** Aho & Ullman, *Compilers (Dragon Book)*, Chapter 3.
