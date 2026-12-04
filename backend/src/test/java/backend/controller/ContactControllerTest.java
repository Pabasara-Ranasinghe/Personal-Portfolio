
package backend.controller;

import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verify;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.web.client.RestClientException;

import backend.dto.ContactRequest;
import backend.service.ContactEmailService;

@SpringBootTest
@AutoConfigureMockMvc
class ContactControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ContactEmailService emailService;

    @Test
    void acceptsValidContactRequest() throws Exception {
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .header("Origin", "http://localhost:5176")
                        .content("""
                                {"name":"Ada Lovelace","email":"ada@example.com","message":"Hello from the portfolio contact form."}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message")
                        .value("Your message has been sent successfully."))
                .andExpect(header().string(
                        "Access-Control-Allow-Origin",
                        "http://localhost:5176"));

        verify(emailService).send(any(ContactRequest.class));
    }

    @Test
    void rejectsInvalidContactRequest() throws Exception {
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"A","email":"not-an-email","message":"short"}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").exists());
    }

    @Test
    void returnsBadGatewayWhenResendRequestFails() throws Exception {
        doThrow(new RestClientException("Resend API request failed"))
                .when(emailService).send(any(ContactRequest.class));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Ada Lovelace","email":"ada@example.com","message":"Hello from the portfolio contact form."}
                                """))
                .andExpect(status().isBadGateway())
                .andExpect(jsonPath("$.message")
                        .value("The message could not be delivered. Please try again later."));
    }

    @Test
    void returnsServiceUnavailableWhenResendIsNotConfigured() throws Exception {
        doThrow(new IllegalStateException("Resend API key is not configured."))
                .when(emailService).send(any(ContactRequest.class));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Ada Lovelace","email":"ada@example.com","message":"Hello from the portfolio contact form."}
                                """))
                .andExpect(status().isServiceUnavailable())
                .andExpect(jsonPath("$.message")
                        .value("Email service is not configured."));
    }

    @Test
    void allowsProductionFrontendPreflight() throws Exception {
        mockMvc.perform(options("/api/contact")
                        .header("Origin", "https://personal-portfolio-nine-murex-24.vercel.app")
                        .header("Access-Control-Request-Method", "POST")
                        .header("Access-Control-Request-Headers", "content-type"))
                .andExpect(status().isOk())
                .andExpect(header().string(
                        "Access-Control-Allow-Origin",
                        "https://personal-portfolio-nine-murex-24.vercel.app"))
                .andExpect(header().string(
                        "Access-Control-Allow-Methods",
                        org.hamcrest.Matchers.containsString("POST")));
    }
}
