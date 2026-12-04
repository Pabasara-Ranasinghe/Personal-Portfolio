
package backend.controller;

import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClientException;

import backend.dto.ContactRequest;
import backend.service.ContactEmailService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private static final Logger logger =
            LoggerFactory.getLogger(ContactController.class);

    private final ContactEmailService emailService;

    public ContactController(ContactEmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> send(
            @Valid @RequestBody ContactRequest request) {

        try {
            emailService.send(request);

            return ResponseEntity.ok(
                    Map.of("message",
                            "Your message has been sent successfully.")
            );

        } catch (IllegalStateException exception) {

            logger.error("Resend email service is not configured: {}",
                    exception.getMessage());

            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of(
                            "message", "Email service is not configured."
                    ));

        } catch (RestClientException exception) {

            logger.error("Resend API request failed: {}",
                    exception.getClass().getSimpleName());

            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of(
                            "message",
                            "The message could not be delivered. Please try again later."
                    ));
        }
    }
}
