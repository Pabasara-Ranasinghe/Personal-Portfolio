package backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @NotBlank
        @Size(min = 2, max = 100)
        @Pattern(regexp = "^[^\\p{Cntrl}<>]{2,100}$")
        String name,
        @NotBlank
        @Email
        @Size(max = 254)
        @Pattern(regexp = "^[^\\p{Cntrl}\\s<>]{3,254}$")
        String email,
        @NotBlank
        @Size(min = 10, max = 5000)
        String message) {

    public ContactRequest {
        name = name == null ? null : name.trim();
        email = email == null ? null : email.trim();
        message = message == null ? null : message.trim();
    }
}
