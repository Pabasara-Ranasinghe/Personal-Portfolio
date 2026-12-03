### <p align="center">My Personal Portfolio</p>
<p align="center"> <strong>Software Engineering Student & Developer</strong> </p>

<p align="center"> A modern, responsive personal portfolio showcasing my software engineering journey, technical skills, projects, education, and experience. </p>

<p align="center"> <a href="https://personal-portfolio-nine-murex-24.vercel.app/"> <strong>🌐 View Live Portfolio</strong> </a> </p>

---

## ✨ About

This is my personal portfolio website, designed to present my journey as a Software Engineering student and developer.

The portfolio brings together my technical skills, academic background, projects, experience, and contact information in a clean and modern interface.

It is built with a focus on:

* Modern and responsive UI
* Clean and minimal design
* Mobile-friendly navigation
* Light and dark themes
* Smooth section transitions and animations
* Interactive project presentation
* Accessible contact information
* Responsive layouts across different screen sizes

---

## 🚀 Features

### 🎨 Modern UI

A clean, minimal, and responsive interface designed to provide a consistent experience across desktop, tablet, and mobile devices.

### 🌙 Light & Dark Theme

The portfolio includes a theme toggle with dedicated color palettes for both light and dark modes.

### 📱 Responsive Design

The layout adapts to different screen sizes with a mobile-friendly navigation menu and responsive sections.

### 💻 Projects Showcase

A dedicated projects section highlights selected academic, personal, web, AI, and IoT projects.

### 🎓 Education Timeline

An interactive timeline presents my academic journey, including my:

* Higher National Diploma in Software Engineering
* Diploma in Software Engineering
* Certificate in Software Engineering

### 📩 Contact Section

Visitors can find my contact information and submit project or collaboration inquiries through the contact form.

### 🔗 Social Links

Quick access to my:

* GitHub
* LinkedIn
* Email

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* JavaScript
* HTML5
* CSS3

### UI & Design

* Responsive Web Design
* CSS Animations
* Modern UI/UX principles
* Responsive layouts
* Theme-based design

### Icons

* React Icons

### Backend

* Java
* Spring Boot
* REST API

### Deployment

* Vercel
* GitHub

---

## 🌐 Live Website

<p align="center">
  <a href="https://personal-portfolio-nine-murex-24.vercel.app/">
    <img src="https://img.shields.io/badge/Visit%20My%20Portfolio-E83C91?style=for-the-badge&logo=vercel&logoColor=white" alt="Visit My Portfolio">
  </a>
</p>

---

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/PabasaraRanasinghe216/Personal-Portfolio.git
```

### 2. Navigate to the frontend

```bash
cd Personal-Portfolio/frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local Vite development URL shown in your terminal.

### Contact form email configuration

The contact form sends requests to the Spring Boot API. Start the backend from `backend` with `.\mvnw spring-boot:run` (Windows) or `./mvnw spring-boot:run` (macOS/Linux). Configure these environment variables for the backend before starting it:

* `MAIL_USERNAME`: the Gmail account used to send contact notifications.
* `MAIL_PASSWORD`: a Google App Password for that account (never the normal account password).
* `CONTACT_RECIPIENT`: destination mailbox; defaults to `rpabasara216@gmail.com`.
* `CORS_ALLOWED_ORIGINS`: comma-separated exact frontend origins; defaults to localhost and the production Vercel URL documented above.

To create an App Password, enable 2-Step Verification on the sending Google account, then open Google Account → Security → 2-Step Verification → App passwords. Create a password for this portfolio backend and put its 16 characters in `MAIL_PASSWORD` (spaces may be omitted). App Passwords may be unavailable for some managed or advanced-protection accounts.

For local development, copy `backend/.env.example` into your local environment manager or export its variables in the shell; Spring Boot does not automatically load `.env` files. Copy `frontend/.env.example` to `frontend/.env.local`, set `VITE_API_BASE_URL=http://localhost:8082`, and restart Vite. Local `.env` files are ignored by Git.

For deployment, add `MAIL_USERNAME`, `MAIL_PASSWORD`, and `CORS_ALLOWED_ORIGINS` in the backend hosting provider's environment-variable settings. Set `CORS_ALLOWED_ORIGINS` to the exact deployed frontend origin (including `https://`, without a path). In the Vercel project, set `VITE_API_BASE_URL` to the backend's public base URL (scheme and hostname, without `/api/contact`) and redeploy. The backend URL is intentionally not assumed by this project.

To test end to end, start the backend with valid Gmail credentials, start the frontend, open the Contact section, submit valid name/email/message values, and confirm delivery to `CONTACT_RECIPIENT`; use Reply to verify the visitor address is set as Reply-To. Also try empty/invalid fields and a stopped backend to confirm validation and error feedback.

---

## 🚀 Deployment

The frontend is deployed using **Vercel** and connected to the GitHub repository.

Changes pushed to the connected Git repository can trigger new deployments automatically through Vercel's Git integration.

**Live:**
https://personal-portfolio-nine-murex-24.vercel.app/

---

## ☁️ Contact

<p align="center">
  <a href="mailto:rpabasara216@gmail.com">
    <img src="https://img.shields.io/badge/Email-rpabasara216%40gmail.com-E83C91?style=for-the-badge&logo=gmail&logoColor=white" alt="Email">
  </a>
  <a href="https://www.linkedin.com/in/pabasara-ranasinghe-359523313/" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-Pabasara%20Ranasinghe-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
  <a href="https://github.com/Pabasara-Ranasinghe" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-Pabasara--Ranasinghe-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
</p>


---

## 👩‍💻 About Me

I'm **Pabasara Ranasinghe**, a Software Engineering student passionate about building modern digital experiences and solving real-world problems through technology.

I'm particularly interested in frontend development, full-stack applications, AI-integrated systems, and creating clean and user-friendly interfaces.

---

<p align="center">
  Built with ❤️ using React & Spring Boot
</p>

<p align="center">
  © 2026 Pabasara Ranasinghe
</p>
