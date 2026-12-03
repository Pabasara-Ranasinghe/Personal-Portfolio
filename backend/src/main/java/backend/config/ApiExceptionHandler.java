package backend.config;

import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> invalidRequest(MethodArgumentNotValidException exception) {
        String message = exception.getBindingResult().getFieldErrors().stream()
                .map(error -> switch (error.getField()) {
                    case "name" -> "Please enter a name between 2 and 100 characters.";
                    case "email" -> "Please enter a valid email address.";
                    case "message" -> "Please enter a message between 10 and 5000 characters.";
                    default -> "Please check your details and try again.";
                })
                .distinct()
                .reduce((first, second) -> first + " " + second)
                .orElse("Please check your details and try again.");

        return ResponseEntity.badRequest().body(Map.of("message", message));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, String>> unreadableRequest(HttpMessageNotReadableException exception) {
        return ResponseEntity.badRequest()
                .body(Map.of("message", "Please check your details and try again."));
    }
}
