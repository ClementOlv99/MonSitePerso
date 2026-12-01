package Siteweb.backend.rider;
import java.text.Normalizer;
import java.util.Locale;

public final class TextNormalizer {
    private TextNormalizer() {}

    public static String normalize(String s) {
        if (s == null) return "";
        String out = Normalizer.normalize(s, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "");                      
        out = out.replace("ø", "o").replace("Ø", "O")
                 .replace("ł", "l").replace("Ł", "L")
                 .replace("đ", "d").replace("Đ", "D")
                 .replace("æ", "ae").replace("Æ", "AE")
                 .replace("ß", "ss");
        return out.toLowerCase(Locale.ROOT).trim();
    }
}