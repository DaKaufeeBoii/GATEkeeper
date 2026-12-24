# 🖥 Application Layer Protocols: DNS, HTTP, SMTP, and FTP

**Syllabus:** Domain Name System (DNS), HTTP (1.0, 1.1, 2.0), Persistent vs Non-persistent HTTP, RTT calculations, Electronic mail architecture (SMTP, POP3, IMAP), File Transfer Protocol (FTP).  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. Domain Name System (DNS)

* **Port & Transport:** Operates over **UDP Port 53** for standard client queries; uses **TCP Port 53** for Zone Transfers between servers or responses exceeding 512 bytes.
* **Hierarchical Resolution:**
  Root DNS Servers $\to$ Top-Level Domain (TLD) Servers (`.com`, `.org`, `.in`) $\to$ Authoritative DNS Servers.
* **Resolution Types:**
  * **Recursive Query:** The contacted server is obligated to obtain the answer and return it to the client (Puts burden on server).
  * **Iterative Query:** The contacted server replies with the IP address of the next DNS server to contact (Client performs repeated lookups).
* **Common Resource Records (RR):**
  * `A`: Maps hostname to IPv4 address.
  * `AAAA`: Maps hostname to IPv6 address.
  * `NS`: Authoritative name server for domain.
  * `CNAME`: Canonical alias name for an actual hostname.
  * `MX`: Mail exchange server for domain.

---

## 2. Hypertext Transfer Protocol (HTTP)

Operates over **TCP Port 80** (HTTPS over **TCP Port 443**). Stateless client-server protocol.

### Persistent vs Non-Persistent HTTP Time Calculations
Suppose a web page contains a base HTML file and $k$ embedded image objects.
Let $\text{RTT}$ be the round-trip time between client and server, and $T_o$ be the transmission time of an object.

1. **Non-Persistent HTTP (HTTP 1.0):**
   * Each object requires a separate TCP connection:
     $$\text{Time per object} = 2 \times \text{RTT} + T_o$$
     *(1 RTT for TCP 3-way handshake $+$ 1 RTT for HTTP request/response)*
   * Total Time (Serial without parallel sockets):
     $$\text{Total Time} = (1 + k) \times (2 \cdot \text{RTT}) + \sum T_i$$
2. **Persistent HTTP without Pipelining (HTTP 1.1 default):**
   * Single TCP connection established initially:
     $$\text{Total Time} = 2 \cdot \text{RTT} (\text{initial handshake}) + (1 + k) \cdot \text{RTT} + \sum T_i$$
3. **Persistent HTTP with Pipelining:**
   * Client sends requests for all $k$ objects back-to-back in 1 single RTT:
     $$\text{Total Time} = 2 \cdot \text{RTT} + \text{RTT} + \text{RTT} + \dots = 3 \cdot \text{RTT} + \sum T_i$$

---

## 3. Email Protocols (SMTP vs POP3 / IMAP)

* **Simple Mail Transfer Protocol (SMTP):**
  * Operates over **TCP Port 25**.
  * **Push Protocol:** Used to push emails from sender client to mail server, and between mail servers.
  * Uses 7-bit ASCII format (MIME standard encapsulates multimedia/binary attachments).
* **Post Office Protocol (POP3):**
  * Operates over **TCP Port 110**.
  * **Pull Protocol:** Downloads emails to local client and deletes from server (stateless).
* **Internet Message Access Protocol (IMAP):**
  * Operates over **TCP Port 143**.
  * **Pull Protocol:** Synchronizes email state (folders, read status) directly on remote server.

---

## 4. File Transfer Protocol (FTP)

* **Dual-Connection Architecture (Out-of-Band Control):**
  1. **Control Connection (Port 21):** Stays open for the duration of the entire user session to send commands (`USER`, `PASS`, `RETR`, `STOR`).
  2. **Data Connection (Port 20):** Opened and closed dynamically for each individual file transfer.

---

## 🔗 Curated Online Resources
* 📺 **Ravindrababu Ravula:** [Application Layer Protocols (DNS, HTTP, SMTP)](https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Application Layer](https://gateoverflow.in/questions/computer-networks/application-layer)
* 📚 **Standard Book:** Kurose & Ross, *Computer Networking: A Top-Down Approach*, Chapter 2.
