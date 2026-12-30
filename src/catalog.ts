import { rabbiSchema, type Edition as KitEdition } from "@rabbi-kit/react";

export interface Edition extends KitEdition {
  bioHref: string;
  seasons: string[];
  letter: { text: string; href: string };
}

export const edition: Edition = {
  searchPlaceholder: "נושא או מילה מהתשובה",
  theme: "hebron",
  features: ["land-settlement", "land-tel-aviv", "land-torah"],
  book: "דבר חברון",
  seasons: ["toldot", "purim", "seder", "blessings"],
  letter: {
    text: "שמחנו יחדיו בגידולה של הקריה ובהרחבת היישוב היהודי בחברון",
    href: "https://www.srugim.co.il/97662-עוזב-את-קרית-ארבע-אמשיך-להלחם-על-הארץ",
  },
  bioHref: "https://www.rabanim.org/crew",
  rabbi: rabbiSchema.parse({
    id: "lior",
    name: "הרב דוב ליאור",
    location: "קריית ארבע, חברון",
    bio: "הרב ליאור כיהן כרב קריית ארבע וחברון וכראש ישיבת ניר. תשובותיו בהלכה נדפסו בסדרת ״דבר חברון״ על ארבעת חלקי השולחן ערוך. בעיונו בדברי הרמב״ן על יישוב ארץ ישראל הוא מבחין בין חובת היחיד לדור בארץ ובין חובת הציבור לרשת אותה.",
    resources: [
      {
        id: "land-settlement",
        reference: "הפרחת השממה",
        excerpt:
          "בארץ ישראל, אפילו יש לאדם פרנסה, בפעולת הבניין עצמה יש מצווה.",
        title: "מצוות יישוב ארץ ישראל וכיבושה",
        format: "read",
        href: "https://www.yeshiva.org.il/midrash/11261",
        source: "אתר ישיבה",
        keywords:
          "ישוב הארץ ירושת הארץ רמב״ן רמב״ם ריבונות חקלאות הפרחת השממה אייר תשס״ט",
      },
      {
        id: "land-torah",
        reference: "לימוד תורה",
        context: "שיחה בישיבת רועה ישראל, יצהר",
        title: "חיזוק לומדי התורה ומצוות יישוב ארץ ישראל",
        format: "watch",
        href: "https://www.youtube.com/watch?v=V4L-OM2u8hs",
        source: "יוטיוב",
        keywords: "ישיבת רועה ישראל יצהר לימוד תורה ישוב הארץ ביטחון",
      },
      {
        id: "land-tel-aviv",
        reference: "מגורים בעיר",
        excerpt:
          "בארץ מקיימים מצוות ישוב הארץ בכל מקום בגבול כיבוש עולי מצרים, גם בעיר מיושבת וגדולה.",
        title: "האם מקיימים מצוות יישוב הארץ גם בתל אביב?",
        format: "qa",
        href: "https://www.yeshiva.org.il/ask/54743",
        source: "אתר ישיבה",
        keywords:
          "ארץ ישראל ישוב הארץ ערים מיושבות מגורים התיישבות נגב הפרחת השממה",
      },
      {
        id: "blessings",
        title: "פרשת עקב – הלכות ברכות",
        format: "watch",
        href: "https://www.youtube.com/watch?v=5kyburbTmbk",
        source: "יוטיוב",
        keywords: "פרשת השבוע דברים הודאה שבח",
      },
      {
        id: "seder",
        title: "הלכות ליל הסדר",
        format: "watch",
        href: "https://www.youtube.com/watch?v=_VDK_-85jwE",
        source: "יוטיוב",
        keywords: "מועדים פסח ניסן תשפ״ו",
      },
      {
        id: "toldot",
        title: "פרשת תולדות",
        format: "watch",
        href: "https://www.youtube.com/watch?v=J8ewq2fv9o8",
        source: "יוטיוב",
        keywords: "פרשת השבוע בראשית",
      },
      {
        id: "purim",
        title: "הלכות פורים – מגילה וסעודה",
        format: "watch",
        href: "https://www.youtube.com/watch?v=Y-KxonHKVfo",
        source: "יוטיוב",
        keywords: "מועדים אדר ערים מוקפות פורים משולש",
      },
      {
        id: "shabbat-breakfast",
        excerpt:
          "לכן מותר לך לטעום משהו לפני התפילה אם קשה לך להתרכז בתפילה בלי זה, אבל לא לקדש כי עוד לא התפללת.",
        title: "האם מותר לטעום לפני שחרית בשבת?",
        format: "qa",
        section: "oc",
        href: "https://www.yeshiva.org.il/ask/51101",
        source: "אתר ישיבה",
        keywords: "אורח חיים או״ח קידוש תפילה",
      },
      {
        id: "utensils",
        excerpt:
          "פותחן - לא חייב טבילה היות ואינו נוגע באוכל. קולפן - חייב טבילה, שהרי נוגע באוכל.",
        title: "האם קולפן ופותחן קופסאות טעונים טבילה?",
        format: "qa",
        section: "yd",
        href: "https://www.yeshiva.org.il/ask/50254",
        source: "אתר ישיבה",
        keywords: "יורה דעה יו״ד טבילת כלים כשרות מטבח",
      },
      {
        id: "ring",
        excerpt: "מעיקר הדין אין הבדל אם הטבעת היא מכסף, זהב או מכל מתכת אחרת.",
        title: "טבעת קידושין מזהב או מכסף?",
        format: "qa",
        section: "eh",
        href: "https://www.yeshiva.org.il/ask/53989",
        source: "אתר ישיבה",
        keywords: "אבן העזר אה״ע חופה חתונה נישואין",
      },
      {
        id: "lost-property",
        context:
          "אישה מצאה משקפי שמש של נשים בשירותי נשים. חודש לאחר שתלתה מודעה נפטרה מהם. כעבור חודש נוסף התקשר גבר שטען שהם שלו.",
        excerpt:
          "לא צריך להחזיר לו שלא נראה שזה שלו, והיית בסדר כשחיכית זמן סביר ואז נפטרת מהם.",
        title: "השבת אבדה כשזהות הבעלים מוטלת בספק",
        format: "qa",
        section: "cm",
        href: "https://www.yeshiva.org.il/ask/50463",
        source: "אתר ישיבה",
        keywords: "חושן משפט חו״מ השבת אבידה מציאה משקפי שמש",
      },
    ],
  }),
};
