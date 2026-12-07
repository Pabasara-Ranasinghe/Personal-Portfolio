# My Personal Portfolio

<p align="center">
  <strong>Computer Science with Applied AI Undergraduate</strong>
</p>

<p align="center">
  A modern, responsive personal portfolio showcasing my academic journey, technical skills, projects, achievements, and experience.
</p>

<p align="center">
  <a href="https://pabasara-ranasinghe.vercel.app/">
    <strong>🌐 View Live Portfolio</strong>
  </a>
</p>

---

## ✨ About

This is my personal portfolio website, developed to showcase my journey in Computer Science and Applied Artificial Intelligence.

The portfolio brings together my technical skills, academic background, projects, achievements, experience, and contact information through a clean and modern interface.

It is designed with a focus on:

- Modern and responsive UI
- Clean and minimal design
- Mobile-friendly navigation
- Light and dark themes
- Smooth section transitions and animations
- Interactive project presentation
- Accessible contact information
- Responsive layouts across different screen sizes

---

## 🚀 Features

### 🎨 Modern UI

A clean, minimal, and visually appealing interface designed to provide a consistent experience across desktop, tablet, and mobile devices.

### 🌙 Light & Dark Theme

A theme toggle with dedicated colour palettes for light and dark modes, providing a comfortable browsing experience.

### 📱 Responsive Design

Responsive layouts and mobile-friendly navigation that adapt to different screen sizes.

### 💻 Projects Showcase

A dedicated projects section highlighting selected academic, personal, web development, AI, and IoT projects.

### 🏆 Achievements

A section showcasing competitions, workshops, extracurricular activities, and other accomplishments.

### 🎓 Education Timeline

An interactive timeline presenting my academic journey and educational qualifications.

### 📜 Certificates

A dedicated section highlighting completed courses and professional learning achievements.

### 📩 Contact Form

Visitors can submit messages and collaboration inquiries through the contact form. The backend processes submissions and uses the Resend API for email delivery.

### 🔗 Social Links

Quick access to my:

- GitHub
- LinkedIn
- Email

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- JavaScript
- HTML5
- CSS3

### UI & Design

- Responsive Web Design
- CSS Animations
- Modern UI/UX principles
- CSS Media Queries
- Light and Dark Theme

### Icons

- React Icons
- Lucide React

### Backend

- Java
- Spring Boot
- REST APIs

### Email Integration

- Resend API

### Deployment

- **Frontend:** Vercel
- **Backend:** Render

### Version Control

- Git
- GitHub

---

## 🏗️ Application Architecture

The portfolio follows a frontend-backend architecture.

1. **React Frontend:** Displays the portfolio and provides the user interface.
2. **Spring Boot Backend:** Handles server-side operations and processes contact form submissions.
3. **REST API:** Enables communication between the frontend and backend.
4. **Resend API:** Handles email delivery for contact form messages.

### Contact Form Workflow

```text
Visitor
   |
   v
React Frontend
   |
   | POST /api/contact
   v
Spring Boot Backend
   |
   v
Resend API
   |
   v
Email Inbox
```

---

## 📁 Project Structure

```text
Personal-Portfolio/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── sections/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   ├── .env.example
│   └── pom.xml
│
├── .gitignore
└── README.md
```

---

## 💻 Run Locally

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Java Development Kit (JDK)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Pabasara-Ranasinghe/Personal-Portfolio.git
```

### 2. Navigate to the frontend

```bash
cd Personal-Portfolio/frontend
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Configure the frontend environment

Create a `.env.local` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:8082
```

### 5. Start the frontend development server

```bash
npm run dev
```

The frontend will be available at the local Vite development URL displayed in your terminal.

### 6. Configure and start the backend

Navigate to the `backend` directory and configure the required environment variables.

Create a `.env` file containing:

```env
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_verified_sender_email
CONTACT_RECIPIENT=your_email_address
CORS_ALLOWED_ORIGINS=http://localhost:5176
```

Replace the placeholder values with your actual configuration.

On Windows, if the project includes the backend startup script:

```powershell
.\run-backend.bat
```

Alternatively, use the Maven wrapper:

```bash
./mvnw spring-boot:run
```

The backend runs on port `8082` by default, unless configured otherwise.

**Important:** Never commit API keys, email credentials, or environment files to GitHub.

---

## 📩 Contact Form Email Configuration

The contact form sends a `POST` request to the Spring Boot backend through:

```text
/api/contact
```

The backend processes the submitted information and integrates with the Resend API to deliver the message to the configured recipient.

Required backend environment variables:

| Variable               | Description                                  |
| ---------------------- | -------------------------------------------- |
| `RESEND_API_KEY`       | API key generated from Resend                |
| `RESEND_FROM_EMAIL`    | Sender email configured for Resend           |
| `CONTACT_RECIPIENT`    | Email address that receives contact messages |
| `CORS_ALLOWED_ORIGINS` | Allowed frontend origins                     |

For local development, configure the frontend API URL as:

```env
VITE_API_BASE_URL=http://localhost:8082
```

For production, configure `VITE_API_BASE_URL` in the Vercel project settings with the public Render backend URL.

Configure the backend environment variables in Render's environment settings.

---

## 🚀 Deployment

### Frontend – Vercel

The React frontend is deployed on Vercel and connected to the GitHub repository.

Changes pushed to the connected repository can automatically trigger new deployments through Vercel's Git integration.

**Live Website:**
[https://pabasara-ranasinghe.vercel.app/](https://pabasara-ranasinghe.vercel.app/)

### Backend – Render

The Spring Boot backend is deployed separately on Render.

Render hosts the backend application and provides the public API endpoint used by the frontend.

**Backend Hosting:** Render

---

## 🌐 Live Portfolio

<p align="center">
  <a href="https://pabasara-ranasinghe.vercel.app/">
    <img src="https://img.shields.io/badge/Visit%20My%20Portfolio-E83C91?style=for-the-badge&logo=vercel&logoColor=white" alt="Visit My Portfolio">
  </a>
</p>

---

## 👩‍💻 About Me

I'm **Pabasara Ranasinghe**, a Computer Science undergraduate specialising in Applied Artificial Intelligence.

I'm interested in software development, frontend and full-stack development, artificial intelligence, machine learning, and creating user-friendly digital experiences.

I'm passionate about continuously learning new technologies, developing practical projects, and applying my knowledge to solve real-world problems.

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

\<p align="center">
&#x20; Built with ❤️ using React & Spring Boot
\</p>

\<p align="center">
&#x20; © 2026 Pabasara Ranasinghe
\</p>
