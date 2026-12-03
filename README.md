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

The contact form sends `POST /api/contact` to the Spring Boot API. On Windows, start the backend from `backend` with `.\run-backend.bat`. That script loads `backend/.env`, checks that port 8082 is free, and starts Spring Boot. It does not stop an existing process. On macOS or Linux, export the same variables and run `./mvnw spring-boot:run`.

Required backend environment variables:

* `MAIL_USERNAME`: the Gmail account that sends contact notifications. This must be the account that created the App Password.
* `MAIL_PASSWORD`: a Google App Password for that account. It is 16 letters. Never use the normal Gmail password.
* `CONTACT_RECIPIENT`: destination mailbox. Defaults to `rpabasara216@gmail.com`.
* `CORS_ALLOWED_ORIGINS`: comma-separated exact frontend origins. Defaults to `http://localhost:5176` and `https://personal-portfolio-nine-murex-24.vercel.app`.

Create an App Password only after 2-Step Verification is enabled: Google Account → Security → 2-Step Verification → App passwords. Paste the 16 letters into `MAIL_PASSWORD`. Spaces may be kept or removed. Do not commit `backend/.env`.

Copy `frontend/.env.example` to `frontend/.env.local` and set `VITE_API_BASE_URL=http://localhost:8082` for local development. A production build does not fall back to localhost. Set `VITE_API_BASE_URL` in Vercel to the public backend origin, with no `/api/contact` suffix, and redeploy the frontend.

The Vercel site cannot deliver mail by itself. Visitors of `https://personal-portfolio-nine-murex-24.vercel.app` reach only the static frontend. Deploy this Spring Boot service separately, then point the frontend at that public URL. Hosts such as Render or Railway can run the JAR:

```bash
./mvnw -DskipTests package
java -jar target/portfolio-backend-0.0.1-SNAPSHOT.jar
```

`server.port` uses `PORT` when the host sets it, and otherwise uses 8082. Configure these variables in the host's environment settings, not in Git:

```text
MAIL_USERNAME
MAIL_PASSWORD
CONTACT_RECIPIENT
CORS_ALLOWED_ORIGINS
```

Set `CORS_ALLOWED_ORIGINS` to the exact frontend origin, including `https://` and without a path.

To test locally, start the backend and frontend, open the Contact section, and submit a valid name, email, and message. HTTP 200 means Gmail accepted the message for `CONTACT_RECIPIENT`; reply from that inbox to confirm the visitor address is Reply-To. Invalid fields return HTTP 400. A missing or non-App-Password configuration returns HTTP 503 and does not claim the message was sent.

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
