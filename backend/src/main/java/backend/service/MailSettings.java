package backend.service;

public final class MailSettings {

    private MailSettings() {
    }

    public static String normalizeMailbox(String value) {
        return value == null ? "" : value.trim();
    }

    public static boolean isMailbox(String value) {
        String mailbox = normalizeMailbox(value);
        return mailbox.matches("^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$");
    }

    public static String normalizeAppPassword(String value) {
        if (value == null) {
            return "";
        }
        return value.replace(" ", "").replace("\t", "").trim();
    }

    public static boolean isAppPassword(String value) {
        return normalizeAppPassword(value).matches("^[A-Za-z]{16}$");
    }
}
