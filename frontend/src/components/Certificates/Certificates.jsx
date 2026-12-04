import './Certificates.css'

import artificialIntelligence from './Introduction to Artificial Intelligence (Upskill).png'
import generativeAIStudio from './Introduction to Generative AI Studio (Upskill).png'
import pythonForBeginners from './Python-For-Beginners.png'
import cyberSecurity from './Introduction-to-Cyber-Security.png'
import ml from './Machine-Learning-Using-Python.png'
import aws from './Fundamentals-of-DevOps-On-AWS.png'

import artificialIntelligencePDF from './Introduction to Artificial Intelligence (Upskill).pdf'
import generativeAIStudioPDF from './Introduction to Generative AI Studio (Upskill).pdf'
import pythonForBeginnersPDF from './Python-For-Beginners.pdf'
import cyberSecurityPDF from './Introduction-to-Cyber-Security.pdf'
import mlPDF from './Machine-Learning-Using-Python.pdf'
import awsPDF from './Fundamentals-of-DevOps-On-AWS.pdf'

import useScrollReveal from '../../hooks/useScrollReveal'

function Certificates() {
  const certificatesRef = useScrollReveal()
  const certificates = [
    {
      id: 1,
      title: 'Introduction to Artificial Intelligence',
      issuer: 'Upskill',
      image: artificialIntelligence,
      pdf: artificialIntelligencePDF,
    },
    {
      id: 2,
      title: 'Introduction to Generative AI Studio',
      issuer: 'Upskill',
      image: generativeAIStudio,
      pdf: generativeAIStudioPDF,
    },
    {
      id: 3,
      title: 'Python For Beginners',
      issuer: 'University Of Moratuwa',
      image: pythonForBeginners,
      pdf: pythonForBeginnersPDF,
    },
    {
      id: 4,
      title: 'Introduction to Cyber Security',
      issuer: 'Upskill',
      image: cyberSecurity,
      pdf: cyberSecurityPDF,
    },
    {
      id: 6,
      title: 'Fundamentals of DevOps On AWS',
      issuer: 'Upskill',
      image: aws,
      pdf: awsPDF,
    },
    {
      id: 5,
      title: 'Machine Learning Using Python',
      issuer: 'Upskill',
      image: ml,
      pdf: mlPDF,
    }
  ]

  return (
    <section className="certificates scroll-reveal" id="certificates" ref={certificatesRef}>
      <div className="certificates-container">

        {/* Section Header */}
        <div className="certificates-header">
          <p className="section-subtitle">MY LEARNING JOURNEY</p>

          <h2>
            Certificates & <span>Certifications</span>
          </h2>

          <p className="certificates-description">
            Professional certifications and completed courses that reflect
            my continuous learning and growing interest in technology.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <div className="certificate-card" key={certificate.id}>

              {/* Certificate Image */}
              <div className="certificate-image">
                <a
                  href={certificate.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-image"
                  aria-label={`View ${certificate.title} certificate`}
                >
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    loading="lazy"
                  />
                </a>
              </div>

              {/* Certificate Details */}
              <div className="certificate-content">

                <span className="certificate-label">
                  CERTIFICATE
                </span>

                <h3>{certificate.title}</h3>

                <p className="certificate-issuer">
                  Issued by {certificate.issuer}
                </p>

                {certificate.date && (
                  <p className="certificate-date">
                    {certificate.date}
                  </p>
                )}

                {certificate.link && (
                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-link"
                  >
                    View Certificate <span>↗</span>
                  </a>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Certificates
