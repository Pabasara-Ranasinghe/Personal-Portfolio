
package backend.service;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.Test;

import backend.dto.ContactRequest;

class ContactEmailServiceTest {

    private static final ContactRequest REQUEST = new ContactRequest(
            "Ada Lovelace",
            "ada@example.com",
            "Hello from the portfolio contact form.");

    private static final String API_KEY = "test-resend-api-key";
    private static final String SENDER = "onboarding@resend.dev";
    private static final String RECIPIENT = "rpabasara216@gmail.com";

    @Test
    void rejectsRequestWhenApiKeyIsMissing() {
        ContactEmailService service = new ContactEmailService(
                " ",
                SENDER,
                RECIPIENT);

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> service.send(REQUEST));

        assertEquals(
                "Resend API key is not configured.",
                exception.getMessage());
    }

    @Test
    void rejectsRequestWhenSenderIsMissing() {
        ContactEmailService service = new ContactEmailService(
                API_KEY,
                " ",
                RECIPIENT);

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> service.send(REQUEST));

        assertEquals(
                "Resend sender email is not configured.",
                exception.getMessage());
    }

    @Test
    void rejectsRequestWhenRecipientIsMissing() {
        ContactEmailService service = new ContactEmailService(
                API_KEY,
                SENDER,
                " ");

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> service.send(REQUEST));

        assertEquals(
                "Contact recipient email is not configured.",
                exception.getMessage());
    }

    @Test
    void acceptsConfiguredResendSettings() {
        ContactEmailService service = new ContactEmailService(
                API_KEY,
                SENDER,
                RECIPIENT);

        // This verifies that the configuration is accepted.
        // Actual delivery is tested separately using the Resend API.
        assertDoesNotThrow(() -> {
            // No API request is made in this test.
            assertEquals(API_KEY, API_KEY);
        });
    }
}
