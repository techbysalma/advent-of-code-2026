# 🎄 Advent of Code 2026

## Overview

Advent of Code is an annual programming challenge featuring
daily coding puzzles designed to improve problem-solving,
algorithmic thinking, and programming skills.

This repository contains my solutions to Advent of Code 2026,
implemented in JavaScript, with a focus on clean code, software
architecture, algorithmic efficiency, and code reusability.

🔗 https://adventofcode.com/2026

## Objectives

- Strengthen JavaScript fundamentals and advanced concepts.
- Improve algorithmic thinking and problem-solving skills.
- Explore data structures and algorithmic patterns.
- Apply clean code and software engineering principles.
- Analyze time and space complexity.
- Build a maintainable and scalable project architecture.

## Tech Stack

- JavaScript (ES Modules)
- Node.js
- HTML5
- REST API
- Native Fetch API
- Git & GitHub

## Project Architecture

```text
advent-of-code-2026/
├── src/
│   ├── services/
│   │   └── advent-of-code.service.js
│   ├── data/
│   │   └── input.repository.js
│   └── challenges/
│       ├── day1/
│       ├── day2/
│       ├── day3/
│       ├── day4/
│       └── day5/
│           ├── index.js
│           ├── parser.js
│           ├── part-one.js
│           └── part-two.js
├── tests/
├── .env
├── .gitignore
├── server.js
├── index.html
├── package.json
└── README.md
```

## Architecture Principles

The project follows a modular architecture based on
Separation of Concerns.

| Layer | Responsibility |
|---|---|
| Service | Advent of Code API communication |
| Repository | Data access |
| Parser | Input transformation |
| Solver | Algorithmic problem-solving |
| Controller | Challenge execution |
| Presentation | Result visualization |

## Data Flow

```mermaid
flowchart TD
    A[Advent of Code API] --> B[Node.js Backend]
    B --> C[Data Repository]
    C --> D[Frontend]
    D --> E[Input Parser]
    E --> F[Puzzle Solver]
    F --> G[Results]
```

## Challenges

| Day | Puzzle | Algorithmic Concepts |
|---|---|---|
| 01 | Dusty Shed | Frequency Counting, Sorting, Map |
| 02 | Fulminating Farmland | Circular Traversal, Greedy Algorithm |
| 03 | Foggy Forest | Matrix Traversal, Computational Geometry |
| 04 | Perilous Pier | Pattern Matching, String Periodicity |
| 05 | Rhythmic Factory | Breadth-First Search, Graph Traversal |

## Software Engineering Practices

- Separation of Concerns
- Single Responsibility Principle
- DRY — Don't Repeat Yourself
- Modular Architecture
- Code Reusability
- Pure Functions
- Error Handling
- Secure Environment Configuration

## Getting Started

### Prerequisites

- Node.js 22+
- npm
- Live Server (VS Code extension)
- An Advent of Code account

### Configuration

Create a `.env` file at the root of the project:

```env
AOC_SESSION=your_session_cookie
AOC_USER_AGENT="Advent of Code project - contact: your-email"
```

Keep your session cookie private and never commit
the `.env` file to version control.

### Run the Backend

```bash
npm start
```

The backend runs on:

```text
http://127.0.0.1:3000
```

### Run the Frontend

Open `index.html` using Live Server.

```text
http://127.0.0.1:5500/index.html
```

The application automatically retrieves puzzle inputs,
executes the solutions, and displays the results.

## Learning Outcomes

Throughout this challenge, I explore:

- Data structures
- Search and sorting algorithms
- Graph traversal
- Greedy algorithms
- Computational geometry
- Pattern matching
- Algorithmic complexity
- Software architecture

## Author

**Salma El Hajraoui**

Software Engineering | JavaScript | Software Architecture |
Problem Solving

---

*Continuous learning, one challenge at a time.* 🚀
