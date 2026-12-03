package backend.config;

import backend.service.MailSettings;
import java.util.Properties;
import org.springframework.beans.factory.config.BeanPostProcessor;
import org.springframework.mail.javamail.JavaMailSenderImpl;
import org.springframework.stereotype.Component;

@Component
public class GmailMailSenderCustomizer implements BeanPostProcessor {

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        if (bean instanceof JavaMailSenderImpl sender) {
            sender.setUsername(MailSettings.normalizeMailbox(sender.getUsername()));
            sender.setPassword(MailSettings.normalizeAppPassword(sender.getPassword()));
            sender.setDefaultEncoding("UTF-8");

            Properties properties = sender.getJavaMailProperties();
            properties.put("mail.smtp.auth", "true");
            properties.put("mail.smtp.starttls.enable", "true");
            properties.put("mail.smtp.starttls.required", "true");
            properties.put("mail.smtp.ssl.trust", "smtp.gmail.com");
            properties.put("mail.debug", "false");
        }
        return bean;
    }
}
