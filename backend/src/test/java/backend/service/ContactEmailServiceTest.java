package backend.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import backend.dto.ContactRequest;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.mail.MailAuthenticationException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;

class ContactEmailServiceTest {

    private static final ContactRequest REQUEST = new ContactRequest(
            "Ada Lovelace",
            "ada@example.com",
            "Hello from the portfolio contact form.");

    @Test
    void sendsFromConfiguredAccountWithVisitorReplyTo() {
        JavaMailSender sender = mock(JavaMailSender.class);
        ContactEmailService service = new ContactEmailService(
                sender,
                "rpabasara216@gmail.com",
                "rpabasara216@gmail.com",
                "abcd efgh ijkl mnop");

        service.send(REQUEST);

        ArgumentCaptor<SimpleMailMessage> captor = ArgumentCaptor.forClass(SimpleMailMessage.class);
        verify(sender).send(captor.capture());
        SimpleMailMessage mail = captor.getValue();
        assertEquals("rpabasara216@gmail.com", mail.getFrom());
        assertEquals("rpabasara216@gmail.com", mail.getTo()[0]);
        assertEquals("ada@example.com", mail.getReplyTo());
        assertEquals("Portfolio Contact: Ada Lovelace", mail.getSubject());
        assertTrue(mail.getText().contains("Name: Ada Lovelace"));
        assertTrue(mail.getText().contains("Email: ada@example.com"));
        assertTrue(mail.getText().contains("Hello from the portfolio contact form."));
    }

    @Test
    void doesNotCallSmtpWhenPasswordIsNotAnAppPassword() {
        JavaMailSender sender = mock(JavaMailSender.class);
        ContactEmailService service = new ContactEmailService(
                sender,
                "rpabasara216@gmail.com",
                "rpabasara216@gmail.com",
                "normal-password");

        IllegalStateException exception = assertThrows(IllegalStateException.class, () -> service.send(REQUEST));

        assertEquals("Gmail app password is not configured.", exception.getMessage());
        verify(sender, never()).send(any(SimpleMailMessage.class));
    }

    @Test
    void doesNotCallSmtpWhenSenderIsMissing() {
        JavaMailSender sender = mock(JavaMailSender.class);
        ContactEmailService service = new ContactEmailService(
                sender,
                "rpabasara216@gmail.com",
                " ",
                "abcdefghijklmnop");

        IllegalStateException exception = assertThrows(IllegalStateException.class, () -> service.send(REQUEST));

        assertEquals("Email sender address is not configured.", exception.getMessage());
        verify(sender, never()).send(any(SimpleMailMessage.class));
    }

    @Test
    void doesNotCallSmtpWhenRecipientIsMissing() {
        JavaMailSender sender = mock(JavaMailSender.class);
        ContactEmailService service = new ContactEmailService(
                sender,
                " ",
                "rpabasara216@gmail.com",
                "abcdefghijklmnop");

        IllegalStateException exception = assertThrows(IllegalStateException.class, () -> service.send(REQUEST));

        assertEquals("Email recipient address is not configured.", exception.getMessage());
        verify(sender, never()).send(any(SimpleMailMessage.class));
    }

    @Test
    void reportsAuthenticationFailureWithoutClaimingSuccess() {
        JavaMailSender sender = mock(JavaMailSender.class);
        doThrow(new MailAuthenticationException("Authentication failed"))
                .when(sender).send(any(SimpleMailMessage.class));
        ContactEmailService service = new ContactEmailService(
                sender,
                "rpabasara216@gmail.com",
                "rpabasara216@gmail.com",
                "abcdefghijklmnop");

        assertThrows(MailAuthenticationException.class, () -> service.send(REQUEST));
    }
}
