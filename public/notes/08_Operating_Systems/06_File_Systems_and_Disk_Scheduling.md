# 📂 File Systems and Disk Scheduling

**Syllabus:** File allocation methods (Contiguous, Linked, Indexed), UNIX Inode structure, Maximum file size calculations, Disk structure, Seek time, Rotational latency, Transfer time, Disk scheduling algorithms (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK).  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. UNIX Inode Architecture & File Size Calculation

An Inode (Index Node) contains metadata and block pointers for a file:
* **Direct Pointers:** Point directly to data blocks.
* **Single Indirect Pointer:** Points to an index block containing direct pointers.
* **Double Indirect Pointer:** Points to an index block containing single indirect pointers.
* **Triple Indirect Pointer:** Points to an index block containing double indirect pointers.

```
Disk Block Size = B bytes, Disk Block Pointer Size = P bytes
Pointers per Index Block (N) = B / P
```

### Maximum File Size Formula:
$$\text{Max Blocks} = (\text{Direct}) + (\text{Single Indirect} \times N) + (\text{Double Indirect} \times N^2) + (\text{Triple Indirect} \times N^3)$$
$$\text{Maximum File Size} = \text{Max Blocks} \times B \text{ bytes}$$

---

## 2. Disk Geometry & Access Time

$$\text{Total Access Time} = \text{Seek Time} + \text{Rotational Latency} + \text{Transfer Time}$$

1. **Seek Time:** Time required for the read/write head to move to the target cylinder/track.
2. **Rotational Latency:** Time required for the target sector to rotate underneath the head.
   $$\text{Average Rotational Latency} = \frac{1}{2 \times \text{RPM}} \times 60 \text{ seconds}$$
3. **Transfer Time:** Time to read data from sector:
   $$\text{Transfer Time} = \frac{\text{Bytes to Transfer}}{\text{Track Capacity} \times \text{RPM} / 60}$$

---

## 3. Disk Scheduling Algorithms

Given disk cylinders from $0$ to $M-1$ and current head position:

| Algorithm | Head Movement Strategy | Strengths | Drawbacks |
| :--- | :--- | :--- | :--- |
| **FCFS** | Serves requests in exact order of arrival | Fair, zero overhead | Very high head movement |
| **SSTF** | Shortest Seek Time First: Serves request closest to current head position | Lower total seek distance | Severe **starvation** of distant cylinders |
| **SCAN** | Elevator algorithm: Moves towards one end (servicing requests), reaches end cylinder, reverses direction | Avoids starvation | Favors requests near ends over center |
| **C-SCAN** | Circular SCAN: Moves towards one end, reverses back to start **without servicing** returning requests | More uniform waiting time | Slightly higher travel than SCAN |
| **LOOK** | Moves towards one end, but reverses as soon as **no further requests remain in that direction** (doesn't travel to end cylinder) | Saves wasted head travel | Requires lookahead buffer |
| **C-LOOK** | Circular LOOK: Moves towards outer request, jumps directly to the lowest pending request | Standard production disk scheduler | Requires request inspection |

---

## 🔗 Curated Online Resources
* 📺 **Gate Smashers:** [Disk Scheduling & UNIX Inodes](https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Disk Scheduling](https://gateoverflow.in/questions/operating-system/disk-scheduling)
* 📚 **Standard Book:** Silberschatz & Galvin, *Operating System Concepts*, Chapters 11 & 12.
