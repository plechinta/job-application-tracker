# Job Application Tracker

Full-stack Kanban job application tracker built with React, TypeScript, Redux Toolkit, Node.js, Express, and MongoDB. Manage job hunting pipelines, track application statuses, attach tailored PDF resumes, and analyze interview conversion rates.

## Overview & Problem Statement

During an active job search across multiple platforms (LinkedIn, VDAB, recruitment agencies), applications quickly get lost in browser bookmarks and spreadsheets. It becomes difficult to remember which version of a CV was sent to a specific company or when to send a follow-up. 

**Job Application Tracker** centralizes the entire hiring pipeline onto a single interactive Kanban board, helping job seekers stay organized and data-driven.

---

## Tech Stack

* **Frontend:** React, TypeScript, Redux Toolkit, React Router, Axios, CSS Modules, `@dnd-kit`
* **Backend:** Node.js, Express.js (REST API), Mongoose, JWT & `bcryptjs` (Authentication), `Multer` (File uploads)
* **Database:** MongoDB (MongoDB Atlas / Docker)
* **DevOps & Testing:** Docker & Docker Compose, Mocha, Chai, Supertest, ESLint

---

## Features & Roadmap

### Phase 1: Core MVP
- [ ] **Authentication & Security:** User registration and login with JWT-based session handling (isolated workspace per user).
- [ ] **5-Stage Kanban Board:** Track opportunities across `Wishlist`, `Applied`, `Interview`, `Offer`, and `Rejected`.
- [ ] **Application Management (CRUD):** Create, edit, and delete job cards with fields for company name, role title, job posting URL, location/work format (`Remote` / `Hybrid` / `On-site`), salary range, and recruiter/interview notes.
- [ ] **Automated Status History:** Automatic timestamp logging every time an application moves from one stage to another.

### Phase 2: Advanced Features & Polish
- [ ] **Drag-and-Drop Pipeline:** Smooth card reordering and cross-column dragging powered by `@dnd-kit` with optimistic UI updates.
- [ ] **Tailored Resume Attachments:** Upload, store, and preview the exact PDF resume sent for each specific application.
- [ ] **Smart Follow-Up Indicators & Analytics:** Automatic *"Follow-up needed"* badge for applications sitting in `Applied` for over 7 days without updates, plus a top dashboard displaying total applications, weekly activity, and interview conversion rates.

---

## User Flow

1. **Sign Up & Workspace:** The user registers an account and lands on a clean 5-column Kanban board.
2. **Save Opportunity:** Clicks **"+ Add Application"**, pastes the job link, company, and role details $\rightarrow$ the card is added to `Wishlist`.
3. **Apply & Attach CV:** After submitting the application, moves the card to `Applied` (the backend logs the application date) and attaches the tailored PDF resume.
4. **Follow-Up & Interview:** After 7 days without response, a follow-up badge highlights the card $\rightarrow$ the user reaches out to the recruiter, secures an interview, moves the card to `Interview`, and logs the HR contact and call details in the notes.

---

## Project Structure

```text
job-application-tracker/
├── backend/          # Node.js, Express REST API, Mongoose models,