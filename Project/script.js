// Search and filter notes by subject or semester
const noteSearch = document.getElementById("noteSearch");
const semesterFilter = document.getElementById("semesterFilter");
const noteCards = document.querySelectorAll(".note-card");

function filterNotes() {
  const searchText = noteSearch.value.toLowerCase().trim();
  const selectedSemester = semesterFilter.value;

  noteCards.forEach((card) => {
    const title = card.getAttribute("data-title").toLowerCase();
    const semester = card.getAttribute("data-semester");

    const matchesSearch = title.includes(searchText);
    const matchesSemester =
      selectedSemester === "all" || semester === selectedSemester;

    if (matchesSearch && matchesSemester) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

noteSearch.addEventListener("input", filterNotes);
semesterFilter.addEventListener("change", filterNotes);

// Subject Notes & Syllabus Data
const resourcesData = {
  INT219: {
    name: "Web Development (INT219)",
    notes: `
      <h4>Unit 1: HTML5 &amp; Semantic Tags</h4>
      <ul>
        <li>HTML document structure: <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;head&gt;</code>, <code>&lt;body&gt;</code></li>
        <li>Semantic elements: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;footer&gt;</code></li>
        <li>Forms, inputs, tables, and media tags</li>
      </ul>
      <h4>Unit 2: CSS3 &amp; Responsive Design</h4>
      <ul>
        <li>Selectors, Box Model (margin, border, padding, content)</li>
        <li>Flexbox and CSS Grid layouts</li>
        <li>Media queries for mobile-friendly websites</li>
      </ul>
      <h4>Unit 3: JavaScript &amp; DOM</h4>
      <ul>
        <li>Variables (<code>let</code>, <code>const</code>), functions, arrays, and objects</li>
        <li>DOM manipulation: <code>getElementById</code>, <code>querySelector</code>, <code>addEventListener</code></li>
      </ul>
    `,
    syllabus: `
      <h4>Course Syllabus — INT219</h4>
      <ul>
        <li><strong>Unit 1:</strong> Introduction to Web, HTML5 Elements &amp; Forms</li>
        <li><strong>Unit 2:</strong> CSS3 Styling, Box Model, Flexbox &amp; Grid</li>
        <li><strong>Unit 3:</strong> Responsive Web Design &amp; Bootstrap Basics</li>
        <li><strong>Unit 4:</strong> JavaScript Fundamentals &amp; DOM Manipulation</li>
        <li><strong>Unit 5:</strong> Form Validation &amp; Mini Project</li>
      </ul>
    `,
  },
  INT306: {
    name: "Database Management (INT306)",
    notes: `
      <h4>Unit 1: DBMS Basics &amp; ER Model</h4>
      <ul>
        <li>Database vs File System, 3-Schema Architecture</li>
        <li>Entities, Attributes, Relationships, and Cardinality</li>
      </ul>
      <h4>Unit 2: Relational Model &amp; Normalization</h4>
      <ul>
        <li>Primary Key, Foreign Key, Candidate Key</li>
        <li>1NF, 2NF, 3NF, and BCNF to remove data redundancy</li>
      </ul>
      <h4>Unit 3: SQL Queries</h4>
      <ul>
        <li>DDL (CREATE, ALTER, DROP) &amp; DML (SELECT, INSERT, UPDATE, DELETE)</li>
        <li>Joins (INNER, LEFT, RIGHT), GROUP BY, and HAVING</li>
      </ul>
    `,
    syllabus: `
      <h4>Course Syllabus — INT306</h4>
      <ul>
        <li><strong>Unit 1:</strong> Introduction to DBMS &amp; ER Modeling</li>
        <li><strong>Unit 2:</strong> Relational Algebra &amp; SQL Basics</li>
        <li><strong>Unit 3:</strong> Joins, Subqueries &amp; Views</li>
        <li><strong>Unit 4:</strong> Normalization (1NF to BCNF)</li>
        <li><strong>Unit 5:</strong> Transactions, ACID Properties &amp; Concurrency</li>
      </ul>
    `,
  },
  CSE205: {
    name: "Data Structures (CSE205)",
    notes: `
      <h4>Unit 1: Arrays &amp; Linked Lists</h4>
      <ul>
        <li>Time &amp; Space Complexity (Big-O Notation)</li>
        <li>Singly, Doubly, and Circular Linked Lists</li>
      </ul>
      <h4>Unit 2: Stacks &amp; Queues</h4>
      <ul>
        <li>Stack (LIFO): Push, Pop, Infix to Postfix</li>
        <li>Queue (FIFO): Simple Queue, Circular Queue, Deque</li>
      </ul>
      <h4>Unit 3: Trees, Graphs &amp; Sorting</h4>
      <ul>
        <li>Binary Search Tree (BST), Inorder/Preorder/Postorder traversals</li>
        <li>Bubble, Selection, Insertion, Merge, and Quick Sort</li>
      </ul>
    `,
    syllabus: `
      <h4>Course Syllabus — CSE205</h4>
      <ul>
        <li><strong>Unit 1:</strong> Asymptotic Analysis &amp; Arrays</li>
        <li><strong>Unit 2:</strong> Linked Lists (Singly, Doubly, Circular)</li>
        <li><strong>Unit 3:</strong> Stacks, Queues &amp; Recursion</li>
        <li><strong>Unit 4:</strong> Trees, BST &amp; Heaps</li>
        <li><strong>Unit 5:</strong> Graphs (BFS/DFS) &amp; Sorting/Searching</li>
      </ul>
    `,
  },
  CSE310: {
    name: "Java Programming (CSE310)",
    notes: `
      <h4>Unit 1: Java &amp; OOP Basics</h4>
      <ul>
        <li>JDK, JRE, JVM architecture</li>
        <li>Classes, Objects, Constructors, and <code>this</code> keyword</li>
      </ul>
      <h4>Unit 2: 4 Pillars of OOP</h4>
      <ul>
        <li>Encapsulation, Inheritance (<code>extends</code>), Polymorphism (Overloading &amp; Overriding), Abstraction</li>
      </ul>
      <h4>Unit 3: Exception Handling &amp; Collections</h4>
      <ul>
        <li><code>try</code>, <code>catch</code>, <code>finally</code>, <code>throw</code>, <code>throws</code></li>
        <li>ArrayList, HashSet, HashMap</li>
      </ul>
    `,
    syllabus: `
      <h4>Course Syllabus — CSE310</h4>
      <ul>
        <li><strong>Unit 1:</strong> Java Fundamentals, Data Types &amp; Control Flow</li>
        <li><strong>Unit 2:</strong> Classes, Objects &amp; Inheritance</li>
        <li><strong>Unit 3:</strong> Interfaces, Packages &amp; Exception Handling</li>
        <li><strong>Unit 4:</strong> Multithreading &amp; File I/O</li>
        <li><strong>Unit 5:</strong> Java Collections Framework</li>
      </ul>
    `,
  },
  INT108: {
    name: "Python Programming (INT108)",
    notes: `
      <h4>Unit 1: Python Basics</h4>
      <ul>
        <li>Variables, Data Types (int, float, str, bool), Input/Output</li>
        <li>Conditional statements (<code>if</code>, <code>elif</code>, <code>else</code>) &amp; Loops (<code>for</code>, <code>while</code>)</li>
      </ul>
      <h4>Unit 2: Data Structures in Python</h4>
      <ul>
        <li>Lists, Tuples, Sets, and Dictionaries</li>
        <li>String slicing and built-in methods</li>
      </ul>
      <h4>Unit 3: Functions &amp; Files</h4>
      <ul>
        <li>Defining functions with <code>def</code>, return values, and modules</li>
        <li>Reading and writing text files</li>
      </ul>
    `,
    syllabus: `
      <h4>Course Syllabus — INT108</h4>
      <ul>
        <li><strong>Unit 1:</strong> Introduction to Python &amp; Operators</li>
        <li><strong>Unit 2:</strong> Control Flow &amp; Loops</li>
        <li><strong>Unit 3:</strong> Functions &amp; Recursion</li>
        <li><strong>Unit 4:</strong> Lists, Tuples, Sets &amp; Dictionaries</li>
        <li><strong>Unit 5:</strong> File Handling &amp; Basic Modules</li>
      </ul>
    `,
  },
  CSE306: {
    name: "Computer Networks (CSE306)",
    notes: `
      <h4>Unit 1: Network Models</h4>
      <ul>
        <li>OSI 7-Layer Model vs TCP/IP 4-Layer Model</li>
        <li>Topologies: Star, Mesh, Bus, Ring</li>
      </ul>
      <h4>Unit 2: IP Addressing &amp; Routing</h4>
      <ul>
        <li>IPv4 classes (A, B, C), Subnetting, and CIDR</li>
        <li>TCP vs UDP (Connection-oriented vs Connectionless)</li>
      </ul>
      <h4>Unit 3: Application Layer Protocols</h4>
      <ul>
        <li>HTTP/HTTPS, DNS, FTP, SMTP, and DHCP</li>
      </ul>
    `,
    syllabus: `
      <h4>Course Syllabus — CSE306</h4>
      <ul>
        <li><strong>Unit 1:</strong> Network Fundamentals &amp; OSI/TCP-IP Models</li>
        <li><strong>Unit 2:</strong> Physical &amp; Data Link Layer (MAC, Error Detection)</li>
        <li><strong>Unit 3:</strong> Network Layer (IPv4, IPv6, Routing Algorithms)</li>
        <li><strong>Unit 4:</strong> Transport Layer (TCP, UDP, Congestion Control)</li>
        <li><strong>Unit 5:</strong> Application Layer (HTTP, DNS, Email) &amp; Security</li>
      </ul>
    `,
  },
};

const modal = document.getElementById("resourceModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

function openResource(subjectCode, type) {
  const subject = resourcesData[subjectCode];
  if (!subject) return;

  modalTitle.textContent =
    subject.name + (type === "notes" ? " — Notes" : " — Syllabus");
  modalBody.innerHTML = type === "notes" ? subject.notes : subject.syllabus;
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

function closeModalOnBackdrop(event) {
  if (event.target === modal) {
    closeModal();
  }
}

// Handle Contact / Upload Request form submission
const requestForm = document.getElementById("requestForm");
const formStatus = document.getElementById("formStatus");

requestForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const requestType = document.getElementById("requestType").value;
  const subject = document.getElementById("subjectCode").value.trim();

  formStatus.textContent =
    "Thank you, " +
    name +
    "! Your '" +
    requestType +
    "' for " +
    subject +
    " has been submitted.";

  requestForm.reset();
});
