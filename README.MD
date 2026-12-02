# CodeSync — Real-Time Collaborative Coding & AI Interview Platform

A full-stack technical interview workspace built with the **MERN stack**, **Socket.io**, **Monaco Editor**, and **Gemini AI**. Designed to streamline remote technical assessments with real-time multi-user code synchronization, multi-language remote compilation, and automated Big-O complexity analysis.

## Features
- **Real-Time Code & Language Sync:** Low-latency collaborative editing powered by Socket.io rooms.
- **Multi-Language Execution:** Instant compilation and output for Java, JavaScript, Python, and C++.
- **AI Code Evaluator:** Automated technical feedback covering logic correctness, Big-O time/space complexity, and code quality using Gemini AI.
- **Role-Based Authentication:** Secure JWT authentication supporting Interviewer and Candidate workflows.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Monaco Editor, Socket.io Client, Lucide Icons
- **Backend:** Node.js, Express.js, Socket.io, MongoDB & Mongoose, JWT, Bcrypt
- **APIs:** Google Gemini GenAI SDK, Compiler Explorer (Godbolt) Execution API
