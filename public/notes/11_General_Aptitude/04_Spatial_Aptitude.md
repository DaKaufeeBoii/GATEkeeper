# 📐 Spatial Aptitude

**Syllabus:** Transformation of shapes: translation, rotation, scaling, mirroring, reflection, paper folding and cutting, grouping of identical shapes, cube unfolding and face pairing, 2D and 3D spatial visualization.  
**GATE Weightage:** 1 – 3 Marks.

---

## 1. 2D/3D Rotations & Reflections

* **Clockwise / Counter-Clockwise Rotation:**
  * Coordinate transformations for angle $\theta$:
    $$x' = x \cos \theta - y \sin \theta, \qquad y' = x \sin \theta + y \cos \theta$$
  * For $90^\circ$ clockwise: $(x, y) \to (y, -x)$.
  * For $90^\circ$ counter-clockwise: $(x, y) \to (-y, x)$.
  * For $180^\circ$: $(x, y) \to (-x, -y)$.
* **Reflections (Mirror & Water Images):**
  * **Vertical Mirror Line ($y$-axis):** Horizontal flip. Left becomes right, right becomes left. $(x, y) \to (-x, y)$.
  * **Horizontal Mirror Line ($x$-axis / Water Image):** Vertical flip. Top becomes bottom, bottom becomes top. $(x, y) \to (x, -y)$.

---

## 2. Cube Unfolding Rules

When a 6-faced cube is unfolded into a 2D net:

```
        ┌───┐
        │ 1 │
    ┌───┼───┼───┐
    │ 2 │ 3 │ 4 │
    └───┼───┼───┘
        │ 5 │
        ├───┤
        │ 6 │
        └───┘
```

* **Opposite Faces Rule (Alternate Face Rule):**
  In any straight row or column of three or more squares, **alternate faces are always opposite to each other**:
  * Face 3 is opposite to Face 6.
  * Face 1 is opposite to Face 5.
  * Face 2 is opposite to Face 4.
* **Invariance Rule:**
  **Two opposite faces can NEVER appear adjacent to each other in any 3D view of the assembled cube!** (Instant elimination test for options).

---

## 3. Paper Folding & Cutting (Symmetry Tracing)

1. **Count Layers:** Every single fold along an axis doubles the number of paper layers ($2^k$ layers after $k$ folds).
2. **Reverse Tracing (Unfolding Step-by-Step):**
   * Unfold backwards from the final cut shape step by step.
   * At each unfold step, reflect the cuts across the crease / fold line as a mirror axis.
3. Eliminate options where cut shapes do not reflect symmetrically across the crease lines.

---

## 🔗 Curated Online Resources
* 📺 **Saurabh Thakur / Gate Smashers:** [Spatial Aptitude Masterclass for GATE](https://www.youtube.com/results?search_query=gate+spatial+aptitude+paper+folding)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Spatial Aptitude](https://gateoverflow.in/questions/general-aptitude/spatial-aptitude)
