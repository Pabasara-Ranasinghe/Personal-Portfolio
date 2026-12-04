
package backend.service;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import backend.dto.ContactRequest;

@Service
public class ContactEmailService {

    private static final Logger logger =
            LoggerFactory.getLogger(ContactEmailService.class);

    private static final String RESEND_API_URL =
            "https://api.resend.com/emails";

    private final RestClient restClient;
    private final String apiKey;
    private final String recipient;
    private final String senderAddress;

    public ContactEmailService(
            @Value("${resend.api-key:}") String apiKey,
            @Value("${resend.from-email:}") String senderAddress,
            @Value("${portfolio.contact.recipient:}") String recipient) {

        this.restClient = RestClient.create();
        this.apiKey = apiKey;
        this.senderAddress = senderAddress;
        this.recipient = recipient;
    }

    public void send(ContactRequest request) {

        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                    "Resend API key is not configured.");
        }

        if (senderAddress == null || senderAddress.isBlank()) {
            throw new IllegalStateException(
                    "Resend sender email is not configured.");
        }

        if (recipient == null || recipient.isBlank()) {
            throw new IllegalStateException(
                    "Contact recipient email is not configured.");
        }

        Map<String, Object> email = Map.of(
                "from", senderAddress.trim(),
                "to", List.of(recipient.trim()),
                "reply_to", request.email().trim(),
                "subject", "Portfolio Contact: " + request.name().trim(),
                "text",
                "You have received a new message through your portfolio.\n\n"
                        + "Name: " + request.name().trim() + "\n"
                        + "Email: " + request.email().trim() + "\n\n"
                        + "Message:\n"
                        + request.message().trim()
        );

        try {
            restClient.post()
                    .uri(RESEND_API_URL)
                    .header("Authorization", "Bearer " + apiKey.trim())
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(email)
                    .retrieve()
                    .toBodilessEntity();

            logger.info("Portfolio contact email sent successfully through Resend.");

        } catch (RestClientException exception) {

            logger.error(
                    "Resend email delivery failed ({}).",
                    exception.getClass().getSimpleName());

            throw exception;
        }
    }
}
