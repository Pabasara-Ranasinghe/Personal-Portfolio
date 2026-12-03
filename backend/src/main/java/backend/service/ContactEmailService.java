package backend.service;

import backend.dto.ContactRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class ContactEmailService {
    private final JavaMailSender mailSender;
    private final String recipient;
    private final String senderAddress;

    public ContactEmailService(JavaMailSender mailSender,
                               @Value("${portfolio.contact.recipient}") String recipient,
                               @Value("${spring.mail.username:}") String senderAddress) {
        this.mailSender = mailSender;
        this.recipient = recipient;
        this.senderAddress = senderAddress;
    }

    public void send(ContactRequest request) {
        if (!StringUtils.hasText(senderAddress)) {
            throw new IllegalStateException("Email delivery is not configured.");
        }
        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setFrom(senderAddress);
        mail.setTo(recipient);
        mail.setReplyTo(request.email().trim());
        mail.setSubject("Portfolio contact: " + request.name().trim());
        mail.setText("Name: " + request.name().trim() + "\nEmail: " + request.email().trim()
                + "\n\nMessage:\n" + request.message().trim());
        mailSender.send(mail);
    }
}
