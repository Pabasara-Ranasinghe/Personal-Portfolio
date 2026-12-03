package backend.service;

import backend.dto.ContactRequest;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailAuthenticationException;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ContactEmailService {

    private static final Logger logger = LoggerFactory.getLogger(ContactEmailService.class);

    private final JavaMailSender mailSender;
    private final String recipient;
    private final String senderAddress;
    private final String password;

    public ContactEmailService(
            JavaMailSender mailSender,
            @Value("${portfolio.contact.recipient:}") String recipient,
            @Value("${spring.mail.username:}") String senderAddress,
            @Value("${spring.mail.password:}") String password) {
        this.mailSender = mailSender;
        this.recipient = recipient;
        this.senderAddress = senderAddress;
        this.password = password;
    }

    @PostConstruct
    void logConfigurationStatus() {
        if (isReady()) {
            logger.info(
                    "Contact mail is configured for smtp.gmail.com:587 with STARTTLS. Secret values were not logged.");
            return;
        }

        logger.error(
                "Contact mail cannot authenticate to Gmail. senderConfigured={} recipientConfigured={} appPasswordShapeValid={}. "
                        + "MAIL_PASSWORD must be the 16-letter Google App Password for MAIL_USERNAME, not the normal Gmail password. "
                        + "Secret values were not logged.",
                MailSettings.isMailbox(senderAddress),
                MailSettings.isMailbox(recipient),
                MailSettings.isAppPassword(password));
    }

    public void send(ContactRequest request) {
        String from = MailSettings.normalizeMailbox(senderAddress);
        String to = MailSettings.normalizeMailbox(recipient);

        if (!MailSettings.isMailbox(from)) {
            throw new IllegalStateException("Email sender address is not configured.");
        }

        if (!MailSettings.isMailbox(to)) {
            throw new IllegalStateException("Email recipient address is not configured.");
        }

        if (!MailSettings.isAppPassword(password)) {
            logger.error(
                    "Refusing SMTP delivery because MAIL_PASSWORD is not a 16-letter Google App Password. The password was not logged.");
            throw new IllegalStateException("Gmail app password is not configured.");
        }

        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setFrom(from);
        mail.setTo(to);
        mail.setReplyTo(request.email().trim());
        mail.setSubject("Portfolio Contact: " + request.name().trim());
        mail.setText(
                "You have received a new message through your portfolio.\n\n"
                        + "Name: " + request.name().trim() + "\n"
                        + "Email: " + request.email().trim() + "\n\n"
                        + "Message:\n"
                        + request.message().trim());

        try {
            mailSender.send(mail);
        } catch (MailAuthenticationException exception) {
            logger.error(
                    "Gmail rejected SMTP authentication. Confirm that MAIL_USERNAME owns the Google App Password in MAIL_PASSWORD. Credentials were not logged.");
            throw exception;
        } catch (MailException exception) {
            logger.error("Gmail SMTP delivery failed ({}).", exception.getClass().getSimpleName());
            throw exception;
        }
    }

    private boolean isReady() {
        return MailSettings.isMailbox(senderAddress)
                && MailSettings.isMailbox(recipient)
                && MailSettings.isAppPassword(password);
    }
}
