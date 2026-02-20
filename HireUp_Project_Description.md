
# HireUp – Smarter hiring. Stronger communities.

## 🧠 Project Overview

**HireUp** is an AI-powered hiring platform where employers can describe the kind of candidate they're looking for in plain English. The system returns highly relevant, AI-matched candidate profiles, replacing traditional keyword-based filters with natural language understanding and intelligent ranking.

## ⚙️ Core Features

- **Natural Language Search:**  
  Employers input queries like “Frontend dev with Spotify clone experience” and get semantically matched profiles.

- **Resume & Portfolio Summarizer:**  
  Summarizes key skills, projects, and GitHub repos using LLMs.

- **Skill Graph Visualization:**  
  Auto-generates a tech stack map for each candidate profile.

- **Voice Interaction (MVP optional):**  
  Use speech-to-text APIs for searching and feedback.

- **Cultural Fit Estimator (Prototype):**  
  Analyzes tone and values in bios/writing samples to suggest team fit.

## 🔐 Authentication System

- JWT-based authentication
- Role-based access (employer vs candidate)
- Secure session management via HTTPOnly cookies
- Forgot/reset password flow

## 🧱 Tech Stack

- **Frontend:** React + TailwindCSS (Vercel deployment)
- **Backend:** Node.js + Express (Railway deployment)
- **Database:** MongoDB Atlas
- **AI Tools:** OpenAI API, Pinecone (or Weaviate/local for free tier)
- **Other APIs:** GitHub, LinkedIn (where allowed), Web Speech/AssemblyAI for voice

## 🎯 First Milestone (MVP)

- Functional and responsive frontend layout
- Working authentication (sign up, login, role-based routing)
- Employer search interface with AI-matched candidate list
- Candidate profile submission with resume upload
- Resume summarizer with OpenAI (or fallback to dummy data)

## 🛠️ Dev Instructions

- Use environment variables from the beginning (`.env`)
- Modularize components and backend logic for reuse
- Use dummy placeholder data for AI/search if APIs aren’t yet available
- Include code comments, especially around AI/embedding logic
- Prioritize scalability, clean file structure, and clear separation of concerns

---

**Platform Name:** HireUp  
**Tagline:** *Smarter hiring. Stronger communities.*
