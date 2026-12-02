import useScrollReveal from '../../hooks/useScrollReveal'
import './Projects.css'

function Projects() {
    const projectsRef = useScrollReveal()
  return (
    <section
        className="projects scroll-reveal"
        id="projects"
        ref={projectsRef}
    >
      <div className="projects-container">

        <div className="projects-heading">
          <p className="section-label">MY PROJECTS</p>

          <h2>
            Things I've
            <span> built & explored.</span>
          </h2>

          <p>
            A selection of academic, personal, and research projects
            that reflect my interests in software development, AI,
            mobile applications, IoT, and emerging technologies.
          </p>
        </div>

        <div className="projects-grid">

          {/* =========================
              PROJECT 01
          ========================= */}

          <article className="project-card">

            <div className="project-top">
              <span className="project-number">01</span>

              <span className="project-type">
                AI • Full Stack
              </span>
            </div>

            <div className="project-content">

              <h3>Emergency Blood Network</h3>

              <p>
                An AI-powered emergency blood donation management
                platform designed to connect blood donors, hospitals,
                and blood banks during critical situations.
              </p>

              <p>
                Implemented donor eligibility prediction using Machine
                Learning and developed secure RESTful APIs with JWT
                authentication. The application was containerized with
                Docker and deployed on AWS EC2 with automated CI/CD
                using GitHub Actions.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>Vite</span>
                <span>Tailwind CSS</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>MongoDB</span>
                <span>Python</span>
                <span>Flask</span>
                <span>Scikit-learn</span>
                <span>Docker</span>
                <span>AWS EC2</span>
                <span>GitHub Actions</span>
              </div>

            </div>

            <div className="project-footer">

              <span className="project-status">
                Group Project  |  Completed
              </span>

              <a
                href="https://github.com/Pabasara-Ranasinghe/Emergency-Blood-Network"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                <span>↗</span>
              </a>

            </div>

          </article>


          
          {/* =========================
              PROJECT 02 - TOURISM APPLICATION
          ========================= */}

          <article className="project-card">

            <div className="project-top">
              <span className="project-number">02</span>

              <span className="project-type">
                Full Stack • Microservices
              </span>
            </div>

            <div className="project-content">

              <h3>Tourism Application</h3>

              <p>
                A microservices-based tourism booking platform
                designed to simplify travel planning through
                destination discovery and travel package management.
              </p>

              <p>
                Developed a React frontend integrated with
                Spring Boot microservices for authentication,
                booking management, destination management,
                and travel package management. Implemented
                centralized API routing using Spring Cloud Gateway
                and JWT-based authentication.
              </p>

              <p>
                Integrated MySQL databases with Spring Data JPA
                and Flyway database migrations. Used Docker
                and Docker Compose to containerize and run
                the application services together.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>JavaScript</span>
                <span>Java 17</span>
                <span>Spring Boot</span>
                <span>Spring Cloud Gateway</span>
                <span>Spring Data JPA</span>
                <span>MySQL</span>
                <span>Flyway</span>
                <span>REST APIs</span>
                <span>JWT</span>
                <span>Docker</span>
                <span>Docker Compose</span>
              </div>

            </div>

            <div className="project-footer">

              <span className="project-status">
                Group Project | Completed
              </span>

              <a
                href="https://github.com/Pabasara-Ranasinghe/Tourism-Application"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                <span>↗</span>
              </a>

            </div>

          </article>



          {/* =========================
              PROJECT 03
          ========================= */}

          <article className="project-card project-research">

            <div className="project-top">
              <span className="project-number">03</span>

              <span className="project-type">
                Ongoing Research
              </span>
            </div>

            <div className="project-content">

              <h3>MilkGuard Ecosystem</h3>

              <p>
                An IoT-based milk quality monitoring ecosystem focused
                on detecting potential milk spoilage through real-time
                sensor monitoring and cloud-based data processing.
              </p>

              <p>
                The system integrates sensor data with Firebase cloud
                services, includes RFID-based milk collector
                identification, and provides a real-time dashboard for
                monitoring milk quality.
              </p>

              <div className="project-tech">
                <span>ESP-32</span>
                <span>Arduino IDE</span>
                <span>C++</span>
                <span>Node.js</span>
                <span>JavaScript</span>
                <span>Firebase</span>
                <span>IoT</span>
                <span>RFID</span>
              </div>

            </div>

            <div className="project-footer">

              <div className="project-status-container">
                <span className="project-status">
                  Group Project 
                </span>

                <span className="project-status project-status-research">
                  &nbsp;&nbsp;|  Research in Progress
                </span>
              </div>

              <a
                href="https://github.com/Pabasara-Ranasinghe/MilkGuard-Ecosystem.git"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                <span>↗</span>
              </a>

            </div>

          </article>


          {/* =========================
              PROJECT 04
          ========================= */}

          <article className="project-card">

            <div className="project-top">
              <span className="project-number">04</span>

              <span className="project-type">
                Web Development
              </span>
            </div>

            <div className="project-content">

              <h3>Medora</h3>

              <p>
                An AI-powered health guidance application
                designed to help users better understand 
                their medical reports and health-related information. Medora combines AI-assisted explanations with a simple, intuitive interface to make complex medical information easier to understand and more accessible.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>Vite</span>
                <span>Java</span>
                <span>Spring Boot</span>
                <span>MySQL</span>
                <span>REST API</span>
                <span>AI</span>
              </div>

            </div>

            <div className="project-footer">

              <span className="project-status">
                Individual Project  |  Completed
              </span>

              <a
                href="https://github.com/Pabasara-Ranasinghe/Medora.git"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                <span>↗</span>
              </a>

            </div>

          </article>




        {/* =========================
            PROJECT 05
        ========================= */}

        <article className="project-card">

          <div className="project-top">
            <span className="project-number">05</span>

            <span className="project-type">
              Android • Mobile Application
            </span>
          </div>

          <div className="project-content">

            <h3>TechFix</h3>

            <p>
              An Android application developed to simplify computer
              and mobile repair services by connecting customers
              with repair service providers through a mobile platform.
            </p>

            <p>
              Implemented customer and management interfaces with
              Firebase Authentication, repair service browsing,
              laptop and mobile repair selections, appointment
              booking, and My Bookings functionality.
            </p>

            <p>
              Developed additional management features for handling
              branch locations through Google Maps, appointments,
              technicians, spare parts, repair prices, and payments.
            </p>

            <div className="project-tech">
              <span>Kotlin</span>
              <span>XML</span>
              <span>Android Studio</span>
              <span>Firebase</span>
              <span>Firebase Authentication</span>
              <span>Google Maps</span>
            </div>

          </div>

          <div className="project-footer">

            <span className="project-status">
              Group Project  |  Completed
            </span>

            <a
              href="https://github.com/Pabasara-Ranasinghe/TechFix.git"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project
              <span>↗</span>
            </a>

          </div>

        </article>




        {/* =========================
            PROJECT 06
        ========================= */}

        <article className="project-card">

          <div className="project-top">
            <span className="project-number">06</span>

            <span className="project-type">
              AI • Plant Knowledge
            </span>
          </div>

          <div className="project-content">

            <h3>Cactora</h3>

            <p>
              A cactus knowledge application designed to help
              enthusiasts explore different cactus species,
              discover useful information, and learn more about
              cactus cultivation and care.
            </p>

            <p>
              Developed a structured cactus collection featuring
              information about different genera and species,
              including cactus varieties and hybrid collections.
            </p>

            <p>
              Integrated an AI-powered cactus assistant that helps
              users explore cactus species, understand care
              requirements, learn about growing conditions, and
              get guidance on common cactus-related problems.
            </p>

            <div className="project-tech">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Spring Data JPA</span>
              <span>MySQL</span>
              <span>Gemini AI</span>
              <span>REST API</span>
            </div>

          </div>

          <div className="project-footer">

            <span className="project-status">
              Individual Project  |  Completed
            </span>

            <a
              href="https://github.com/Pabasara-Ranasinghe/Cactora.git"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project
              <span>↗</span>
            </a>

          </div>

        </article>




        {/* =========================
            PROJECT 07
        ========================= */}

        <article className="project-card">

          <div className="project-top">
            <span className="project-number">07</span>

            <span className="project-type">
              Web Application • Education
            </span>
          </div>

          <div className="project-content">

            <h3>Gradexa</h3>

            <p>
              A web-based student marks management system designed
              to simplify academic result management and streamline
              communication between administrators, teachers, and
              students.
            </p>

            <p>
              Implemented role-based authentication and dashboards
              with functionalities for managing students, teachers,
              academic years, classes, subjects, and term-based
              examination marks.
            </p>

            <p>
              Developed automated term result calculations,
              student performance management, class rankings,
              and PDF marksheet generation to support efficient
              academic result processing.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Vite</span>
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Spring Security</span>
              <span>JWT</span>
              <span>Spring Data JPA</span>
              <span>MySQL</span>
            </div>

          </div>

          <div className="project-footer">

            <span className="project-status">
              Individual Project  |  In development
            </span>

            <a
              href="https://github.com/Pabasara-Ranasinghe/Gradexa.git"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project
              <span>↗</span>
            </a>

          </div>

        </article>




        </div>

      </div>
    </section>
  )
}

export default Projects