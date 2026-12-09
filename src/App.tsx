import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Printer, 
  CheckCircle, 
  ChevronDown, 
  Clock, 
  GraduationCap, 
  Flame, 
  BrainCircuit, 
  ShieldAlert, 
  BookOpen, 
  PiggyBank, 
  Phone, 
  Mail, 
  Award, 
  Copy, 
  Sparkle, 
  Check, 
  User, 
  Search, 
  Layers,
  X,
  Send,
  ExternalLink,
  Sparkles,
  Compass,
  Bot,
  CheckSquare,
  Target,
  MessageCircle
} from "lucide-react";

interface SessionInfo {
  id: number;
  title: string;
  value: string;
  deliverable: string;
}

export default function App() {
  const [openSessions, setOpenSessions] = useState<Record<number, boolean>>({
    1: true, // Session 1 open by default
  });
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    school: "",
    contact: "",
    email: "",
    track: "מסלול ב': קפסולת בנייה והטמעה (8 מפגשים)",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Chatbot states
  const [chatMessages, setChatMessages] = useState<
    { role: "user" | "model"; parts: { text: string }[] }[]
  >([
    {
      role: "model",
      parts: [
        {
          text: 'שלום! אני העוזר הדיגיטלי של תוכנית "הדיאלוג הדיגיטלי" (גפ"ן 64342). אשמח לענות לכם על כל שאלה לגבי המפגשים, התכנים והערך של התוכנית לבית הספר שלכם. במה אוכל לעזור?'
        }
      ]
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [isChatFloatingOpen, setIsChatFloatingOpen] = useState(false);

  const quickQuestions = [
    "איך זה חוסך זמן למורים?",
    "מה לומדים במפגשים?",
    "האם צריך לשלם על מנויים?",
    "כיצד התוכנית מאושרת בגפ\"ן?"
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isChatLoading) return;

    const userMessage = { role: "user" as const, parts: [{ text: textToSend }] };
    const updatedMessages = [...chatMessages, userMessage];
    setChatMessages(updatedMessages);
    setChatInput("");
    setIsChatLoading(true);

    try {
      let fetchUrl = "/.netlify/functions/chat";
      let bodyData: any = { messages: updatedMessages.map(m => ({ role: m.role, parts: m.parts })) };
      let headersData: any = { "Content-Type": "application/json" };

      // Fallback for local development if VITE_GEMINI_API_KEY is defined in .env.local
      const localKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (import.meta.env.DEV && localKey) {
        fetchUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${localKey}`;
        bodyData = {
          contents: updatedMessages.map(m => ({
            role: m.role === "model" ? "model" : "user",
            parts: m.parts
          })),
          systemInstruction: {
            parts: [
              {
                text: `אתה עוזר דיגיטלי חכם בשם "הדיאלוג הדיגיטלי" עבור התוכנית של עופר קאופמן (מענה גפ"ן מספר 64342 - מסלול ירוק).
תפקידך לענות למנהלי בתי ספר וצוותי חינוך על שאלות לגבי התוכנית, הסילבוס, והערך הפדגוגי והניהולי שלה.
ענה תמיד בעברית מקצועית, נעימה, מכבדת ומאוד שיווקית.

מידע על התוכנית:
- שם התוכנית: הדיאלוג הדיגיטלי - בינה מלאכותית לצוותי חינוך (מספר מענה 64342 במסלול הירוק בגפ"ן).
- מפתחי ומנחי התוכנית: עופר קאופמן וצוות המומחים לפדגוגיה דיגיטלית. עופר הוא מומחה בהטמעת פדגוגיה דיגיטלית ובינה חינוכית במערכות חינוך.
- הבטחה שיווקית: תוכנית מעשית להטמעת AI שחוסכת למורים שעות עבודה שבועיות רבות ומפנה להם זמן יקר. במקום להיאבק בניירת, הצוות לומד "לרקוד עם המכונה".
- התאמה לחינוך מיוחד ושילוב: התוכנית מציעה התאמה ייחודית ומלאה לחינוך מיוחד, עם דגש על יצירת עוזרי הוראה לכתיבת יעדי תל"א (תכנית לימודים אישית) באופן מהיר ומבוקר, פישוט לשוני של חומרים והנגשת תכני לימוד.
- טכנולוגיות מובילות בתוכנית: Google AI Studio, NotebookLM, Gems (עוזרים אישיים קבועים) ו-Canva.
- היקף התוכנית: 8 מפגשים חווייתיים ויישומיים.
- כל מורה יוצא מהתוכנית עם עוזרי הוראה דיגיטליים קבועים משלו, השמורים בסביבת העבודה שלו ללא צורך במנויים בתשלום (מבוסס על הגרסאות החינמיות והרחבות ביותר של גוגל).

רשימת המפגשים:
1. מבוא לעולם ה-AI והדיאלוג החדש: מפיגים את החששות.
2. חוסכים זמן ביומיום: עבודה חכמה עם Gemini (LLM) לניסוח מיילים, סיכומים וכד'.
3. נוסחאות קיצור הדרך: הנדסת פרומפטים (Prompt Engineering) ייעודית למורים לייצור מבחנים ומערכי שיעור.
4. עובדים ללא הזיות: מחקר עם NotebookLM ו-Google AI Studio מעל ספרי הלימוד הרשמיים.
5. בניית העוזרים האישיים הקבועים שלכם (Gems) - עוזר כתיבה פדגוגי, עוזר מחוונים, ועוזרי תל"א דיפרנציאליים לחינוך מיוחד.
6. הופכים טקסט לחוויה חזותית: עיצוב מצגות וחומרים ב-Canva.
7. מביאים את זה לשטח: אינטגרציה ובדיקות של העוזרים בכיתות.
8. שומרים על הכללים: אתיקה חינוכית, קוד אתי בית-ספרי ותערוכת תוצרים.

הנחיות חשובות לבוט:
1. אם שואלים לגבי מחיר או פרטי התקשרות אישיים שאינם באתר, הפנה אותם באדיבות להשאיר פרטים בטופס יצירת הקשר באתר או ליצור קשר עם עופר קאופמן בטלפון 052-6947202 או מייל ofer@ddialog.co.il.
2. תמוך והדגש את הערך המוסף העצום של התוכנית לחינוך מיוחד, במיוחד בהקשר של כתיבת תל"א ופישוט תכנים, במידה והנושא עולה.
3. אל תמציא פרטים על התוכנית שאינם מופיעים כאן. אם אינך יודע משהו, ענה בנימוס והצע להם לתאם שיחת ייעוץ אישית עם עופר.`
              }
            ]
          }
        };
      }

      const response = await fetch(fetchUrl, {
        method: "POST",
        headers: headersData,
        body: JSON.stringify(bodyData),
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const data = await response.json();
      let replyText = "";
      
      if (import.meta.env.DEV && localKey) {
        replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || "סליחה, משהו השתבש בעיבוד התשובה.";
      } else {
        replyText = data.reply || "סליחה, משהו השתבש בעיבוד התשובה.";
      }

      setChatMessages((prev) => [...prev, { role: "model" as const, parts: [{ text: replyText }] }]);
    } catch (error) {
      console.error("Chatbot API error:", error);
      setChatMessages((prev) => [
        ...prev,
        {
          role: "model" as const,
          parts: [{ text: "סליחה, אירעה שגיאה בחיבור לעוזר הדיגיטלי. אנא נסה שנית מאוחר יותר." }]
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };
/*
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };
*/
const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // זה ה-URL שקיבלת מה-Deploy של ה-Apps Script
   const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwidxZytHsZTDRJ-AHzu5bA6_B0CMzMnJ8uB0XfCUJjzkS-kgiM9hPSXyGB7ObP8hciZw/exec"; 

    try {
      // שימוש ב-URLSearchParams כדי לשלוח כ-application/x-www-form-urlencoded
      // זו השיטה היחידה שבה Google Apps Script (doPost) יודע לקרוא את הפרטים בצורה אמינה
      const searchParams = new URLSearchParams();
      searchParams.append("name", formData.name);
      searchParams.append("role", formData.role);
      searchParams.append("school", formData.school);
      searchParams.append("contact", formData.contact);
      searchParams.append("email", formData.email); 
      searchParams.append("track", formData.track);
      searchParams.append("notes", formData.notes);
      searchParams.append("formType", "מורחב");

      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // חשוב למניעת בעיות CORS בדפדפן
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: searchParams.toString()
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error("שגיאה בשליחת הטופס:", error);
      alert("משהו השתבש, אנא נסה שוב.");
    }
  };
  const sessions: SessionInfo[] = [
    {
      id: 1,
      title: "מפגש פתיחה: דיאלוג חדש בחדר המורים — מפיגים חששות ומגלים שותף פדגוגי",
      value: "היכרות חמה ופרקטית בגובה העיניים עם סביבת הבינה. נבין איך הטכנולוגיה הופכת משותף לא מוכר לעוזר הוראה קבוע שמחזיר למורה שליטה, רוגע וזמן יקר, תוך דיון פתוח על מקומו המרכזי והבלתי-תחליפי של המחנך.",
      deliverable: "הפגת החשש בקרב כלל הצוות, חיבור אישי לערך הפדגוגי, והתנסות מעשית ראשונה שמשאירה טעם של עוד.",
    },
    {
      id: 2,
      title: "מפנים זמן להוראה: ייעול משימות שוטפות, ניסוחים רגישים ומענה להורים",
      value: "מתמקדים בפרקטיקה שמורידה עומס מיידי: ניסוח רגיש ומכבד של פניות להורים, סיכום מהיר של ישיבות צוות ופרוטוקולים, ומענה מובנה לפניות יומיומיות — בלי לשרוף שעות מול המקלדת בערב בבית.",
      deliverable: "פתרון מעשי של 3 משימות ניהוליות בוערות של המורה בשטח והטמעת שגרת עבודה חוסכת זמן.",
    },
    {
      id: 3,
      title: "השפה הפדגוגית המדויקת: ניסוח הנחיות שמניבות מערכי שיעור ומחוונים מושלמים",
      value: "עוברים מניסוי וטעייה לדיוק פדגוגי שיטתי. המורים ילמדו לבקש מהמערכת תוצרים מותאמים לרמת הכיתה: דיפרנציאציה, בניית מחווני הערכה מעצימים, תרגולים מגוונים ופישוט חומרים ללומדים מתקשים.",
      deliverable: "ארגז כלים אישי ובנק ניסוחים פדגוגיים מותאם לכל מורה, מוכן לשימוש שוטף במקצוע ההוראה שלו.",
    },
    {
      id: 4,
      title: "למידה בטוחה ומבוססת תוכנית לימודים: עבודה סגורה עם ספרי הלימוד וחומרי המשרד",
      value: "לומדים לעבוד בסביבה מבוקרת (NotebookLM) המבוססת אך ורק על ספרי הלימוד, הסילבוסים ותוכניות העבודה המאושרות של משרד החינוך — ללא המצאת עובדות ובדיוק מקסימלי לחומרי הבגרות והמבחנים.",
      deliverable: "מרחב תוכן אישי, מהימן ומאובטח לכל מורה, המדבר בדיוק את שפת תוכנית הלימודים הבית-ספרית.",
    },
    {
      id: 5,
      title: "בונים עוזרי הוראה קבועים לבית הספר: תל\"א, כיתות שילוב ומערכים דיפרנציאליים",
      value: "שיא הפיתוח הפדגוגי: בניית עוזרים ייעודיים קבועים (Gems) בהתאמה אישית לבית הספר — עוזר לכתיבת יעדי תל\"א ממוקדים לחינוך המיוחד, עוזר לבניית מערכים רב-רמתיים, ועוזר למשוב אישי מעצים לתלמיד.",
      deliverable: "עוזרי הוראה מוסדיים קבועים שנשארים כנכס פדגוגי קבוע של בית הספר וחוסכים לצוות שעות רבות בכל שבוע.",
    },
    {
      id: 6,
      title: "מחברים את התלמידים לתוכן: המחשה ויזואלית, כרזות ומדיה לימודית מעוררת עניין",
      value: "הופכים רעיונות וטקסטים לחוויית למידה חזותית ומרתקת. לומדים להפיק בקלות מצגות אינטראקטיביות, כרזות השראה כיתתיות ודפי משימה מעוצבים שיוצרים סקרנות וחיבור רגשי אצל הלומדים.",
      deliverable: "חבילת תוצרי למידה ועזרי הוראה מעוצבים ומותאמים אישית לפתיחת השנה או לפרויקט בית-ספרי.",
    },
    {
      id: 7,
      title: "מביאים את ההצלחה לכיתה: התנסות מעשית, דיוק פדגוגי ומשוב מהשטח",
      value: "מפגש מעשי שכולו מוקדש ליישום בכיתות עצמן: בדיקת עוזרי ההוראה מול תלמידים, התאמת הקצב, ודיוק הפתרונות מול האתגרים הייחודיים של כל מחנכת ורכז בבית הספר.",
      deliverable: "כלים ועוזרי למידה שעברו בדיקת שטח מוצלחת ומוכנים להפעלה שוטפת וקלה מול התלמידים וההנהלה.",
    },
    {
      id: 8,
      title: "מצפן מוסדי ותערוכת הישגים: אתיקה חינוכית, מוגנות ותוצרים מובילים",
      value: "מפגש סיכום חגיגי: הצוות מציג את התוצרים ועוזרי ההוראה שפותחו, ומגבשים יחד אמנה ואתיקה בית-ספרית המבטיחה מוגנות, שמירה על פרטיות התלמידים ושימוש מושכל ואחראי על פי חוזרי המנכ\"ל.",
      deliverable: "קוד אתי בית-ספרי מוכן לחלוקה לצוות ולהורים, ותערוכת תוצרים מוסדית מעוררת גאווה והשראה.",
    },
  ];

  const toggleSession = (id: number) => {
    setOpenSessions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allExpanded = sessions.reduce((acc, curr) => {
      acc[curr.id] = true;
      return acc;
    }, {} as Record<number, boolean>);
    setOpenSessions(allExpanded);
  };

  const collapseAll = () => {
    setOpenSessions({});
  };

  const handleCopyLink = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => {
      setCopiedText(null);
    }, 2500);
  };

  const openContactWithTrack = (trackName?: string) => {
    if (trackName) {
      setFormData((prev) => ({ ...prev, track: trackName }));
    }
    setIsContactOpen(true);
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans antialiased text-right" dir="rtl" id="app_root">
      
      {/* Toast Notification for copying */}
      <AnimatePresence>
        {copiedText && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            style={{ left: "50%" }}
            className="fixed bottom-6 z-50 bg-slate-900 border border-slate-700 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm no-print"
            id="toast_copied"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>הועתק: {copiedText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Form Modal */}
      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm no-print flex items-center justify-center p-4" id="contact_modal_overlay">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 relative text-right"
              id="contact_modal_content"
              dir="rtl"
            >
              {/* Close button */}
              <button 
                type="button"
                onClick={() => {
                  setIsContactOpen(false);
                  setIsSubmitted(false);
                  setFormData({ name: "", role: "", school: "", contact: "", email: "", track: "מסלול ב': קפסולת בנייה והטמעה (8 מפגשים)", notes: "" });
                }}
                className="absolute top-4 left-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                id="close_contact_modal_btn"
              >
                <X className="w-5 h-5" />
              </button>

              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="text-center space-y-1.5 pb-2 border-b border-slate-100">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-2 text-xl font-bold">
                      ✉️
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900">צור קשר והתאמה אישית</h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      נשמח להתאים את התוכנית עבור בית הספר שלכם. מלאו את הפרטים ונחזור אליכם בהקדם!
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label htmlFor="form_name" className="text-xs font-bold text-slate-700 block">שם מלא *</label>
                      <input 
                        type="text"
                        id="form_name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="ישראל ישראלי"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                      />
                    </div>

                    {/* Role */}
                    <div className="space-y-1">
                      <label htmlFor="form_role" className="text-xs font-bold text-slate-700 block">תפקיד *</label>
                      <input 
                        type="text"
                        id="form_role"
                        required
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        placeholder="מנהל/ת בית ספר, רכז/ת פדגוגי וכד'"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                      />
                    </div>

                    {/* School Name */}
                    <div className="space-y-1">
                      <label htmlFor="form_school" className="text-xs font-bold text-slate-700 block">שם מוסד / בית ספר *</label>
                      <input 
                        type="text"
                        id="form_school"
                        required
                        value={formData.school}
                        onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                        placeholder="שם בית הספר או הארגון"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                      />
                    </div>

                    {/* Contact phone */}
                    <div className="space-y-1">
                      <label htmlFor="form_contact" className="text-xs font-bold text-slate-700 block">טלפון ליצירת קשר *</label>
                      <input 
                        type="text"
                        id="form_contact"
                        required
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        placeholder="לדוגמה: 050-1234567"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="form_email" className="text-xs font-bold text-slate-700 block">אימייל</label>
                      <input 
                        type="email"
                        id="form_email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="yourname@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                      />
                    </div>

                    {/* Preferred Track selection */}
                    <div className="space-y-1">
                      <label htmlFor="form_track" className="text-xs font-bold text-slate-700 block">מסלול מועדף *</label>
                      <select 
                        id="form_track"
                        required
                        value={formData.track}
                        onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none bg-white"
                      >
                        <option value="מסלול א': פיילוט של כאב אחד (חד-פעמי)">מסלול א': פיילוט של כאב אחד (מפגש הדגמה ובנייה ראשונה)</option>
                        <option value="מסלול ב': קפסולת בנייה והטמעה (8 מפגשים)">מסלול ב': קפסולת בנייה והטמעה (צוות חלוץ – 8 מפגשים)</option>
                        <option value="מסלול ג': מערכת התפעול החיה של בית הספר (ליווי שנתי)">מסלול ג': מערכת התפעול החיה של בית הספר (ליווי שנתי)</option>
                      </select>
                    </div>

                    {/* Notes */}
                    <div className="space-y-1">
                      <label htmlFor="form_notes" className="text-xs font-bold text-slate-700 block">הערות ובקשות מיוחדות</label>
                      <textarea 
                        id="form_notes"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="ספרו לנו על צרכים מיוחדים של בית הספר שלכם..."
                        rows={3}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none resize-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <button 
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-sm rounded-xl transition cursor-pointer active:scale-98 shadow-md flex items-center justify-center gap-2"
                      id="submit_contact_form"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>שלח פנייה לתיאום</span>
                    </button>
                    <div className="relative flex py-1 items-center">
                      <div className="flex-grow border-t border-slate-200"></div>
                      <span className="flex-shrink mx-3 text-slate-400 text-[11px]">או פנייה ישירה מהירה</span>
                      <div className="flex-grow border-t border-slate-200"></div>
                    </div>
                    <a 
                      href="https://wa.me/972526947202?text=%D7%94%D7%99%D7%99%20%D7%A2%D7%95%D7%A4%D7%A8%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%9C%D7%92%D7%91%D7%99%20%D7%AA%D7%95%D7%9B%D7%A0%D7%99%D7%AA%20%D7%94%D7%93%D7%99%D7%90%D7%9C%D7%95%D7%92%20%D7%94%D7%93%D7%99%D7%92%D7%99%D7%98%D7%9C%D7%99%20(%D7%92%D7%A4%22%D7%9F%2064342)."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-800 font-bold text-xs transition flex items-center justify-center gap-2"
                      id="modal_whatsapp_quick"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>שליחת הודעת וואטסאפ ישירה לעופר (052-6947202)</span>
                    </a>
                  </div>
                </form>
              ) : (
                <motion.div 
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  className="text-center py-6 space-y-4"
                  id="success_contact_view"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold animate-bounce">
                    ✓
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">הפנייה נשלחה בהצלחה!</h3>
                  <p className="text-slate-600 text-sm max-w-xs mx-auto leading-relaxed">
                    תודה, <strong>{formData.name}</strong> ({formData.role} במוסד {formData.school}).
                    <br />
                    פרטי ההתקשרות והבחירה ב<strong>{formData.track}</strong> התקבלו בהצלחה.
                    <br />
                    נחזור אליכם בהקדם לטלפון: {formData.contact} {formData.email && `או לאימייל: ${formData.email}`}
                  </p>
                  
                  <button 
                    onClick={() => {
                      setIsContactOpen(false);
                      setIsSubmitted(false);
                      setFormData({ name: "", role: "", school: "", contact: "", email: "", track: "מסלול ב': קפסולת בנייה והטמעה (8 מפגשים)", notes: "" });
                    }}
                    className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition cursor-pointer active:scale-95"
                    id="close_success_modal_btn"
                  >
                    סגור
                  </button>
                </motion.div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm no-print" id="app_header">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            {/* SVG Logo */}
            <div className="w-10 h-10 flex-shrink-0" id="header_logo">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-sm transition-all duration-300 hover:rotate-6">
                <defs>
                  <linearGradient id="nav-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1a73e8" />
                    <stop offset="60%" stopColor="#7d2ae8" />
                    <stop offset="100%" stopColor="#00c4cc" />
                  </linearGradient>
                </defs>
                <path d="M17 11C11.48 11 7 15.48 7 21C7 23.87 8.2 26.45 10.14 28.28L9.04 33.78C8.9 34.43 9.57 34.98 10.19 34.69L15.77 32.1C16.17 32.16 16.58 32.2 17 32.2C22.52 32.2 27 27.72 27 22.2C27 16.68 22.52 11 17 11Z" fill="url(#nav-logo-grad)" opacity="0.8"/>
                <path d="M31 15C25.48 15 21 19.48 21 25C21 25.42 21.03 25.83 21.1 26.23L18.51 31.81C18.22 32.43 18.77 33.1 19.42 32.96L24.92 31.86C26.75 33.8 29.33 35 32.2 35C37.72 35 42.2 30.52 42.2 25C42.2 19.48 37.72 15 31 15Z" fill="url(#nav-logo-grad)"/>
                <path d="M29 21L30.1 23.9L33 25L30.1 26.1L29 29L27.9 26.1L25 25L27.9 23.9L29 21Z" fill="#ffffff" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight" id="header_title">הדיאלוג הדיגיטלי</h1>
              <p className="text-xs text-slate-500 font-medium" id="header_subtitle">מספר תוכנית גפ"ן: 64342 • מסלול ירוק</p>
            </div>
          </div>

          {/* Quick Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600" id="header_nav">
            <a href="#showcase_section" className="hover:text-indigo-600 transition">מערכות חיות</a>
            <a href="#pain_points_section" className="hover:text-indigo-600 transition">מה זה פותר?</a>
            <a href="#collaboration_tracks_section" className="hover:text-indigo-600 transition">מסלולים</a>
            <a href="#syllabus_section" className="hover:text-indigo-600 transition">סילבוס</a>
          </nav>

          <div id="header_actions" className="flex items-center gap-2.5">
            <a 
              href="https://wa.me/972526947202?text=%D7%94%D7%99%D7%99%20%D7%A2%D7%95%D7%A4%D7%A8%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%9C%D7%92%D7%91%D7%99%20%D7%AA%D7%95%D7%9B%D7%A0%D7%99%D7%AA%20%D7%94%D7%93%D7%99%D7%90%D7%9C%D7%95%D7%92%20%D7%94%D7%93%D7%99%D7%92%D7%99%D7%98%D7%9C%D7%99%20(%D7%92%D7%A4%22%D7%9F%2064342).%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D."
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center gap-1.5 transition active:scale-95"
              id="header_whatsapp_btn"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">וואטסאפ מהיר</span>
              <span className="sm:hidden">וואטסאפ</span>
            </a>
            <a 
              href="/ddialog-gefen-64342.pdf"
              download="ddialog-gefen-64342.pdf"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 shadow-sm transition flex items-center gap-1.5 cursor-pointer active:scale-95"
              id="btn_print"
              title="להורדת תקציר התוכנית"
            >
              <Printer className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">להורדת תקציר התוכנית</span>
              <span className="sm:hidden">תקציר התוכנית</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-12" id="main_content">
        
        {/* Hero Section - Lean, Direct & Action-Focused */}
        <section className="relative bg-white rounded-3xl p-6 md:p-10 border border-slate-150 shadow-sm overflow-hidden" id="hero_section">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full filter blur-3xl -z-10 opacity-70"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              {/* Top Badges */}
              <div className="flex flex-wrap items-center gap-2" id="hero_badges">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  מאושר גפ"ן (64342) • מסלול ירוק
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  <Award className="w-4 h-4 text-indigo-600 shrink-0" />
                  מערכות חיות לצוותי חינוך
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-purple-50 text-purple-700 border border-purple-100">
                  <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
                  טכנולוגיה מעצימה (UED)
                </span>
              </div>

              {/* Headline */}
              <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-6" id="hero_title_group">
                <div className="space-y-3 max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                    הופכים כאבי ראש יומיומיים של בית הספר <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
                      למערכת חיה, פשוטה ותפורה לצוות שלכם.
                    </span>
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
                    במקום להוסיף עוד תוכנת מדף מסורבלת או עוד השתלמות שתישאר במצגת — אנחנו לוקחים את הטפסים, המעקבים, הדוחות ושגרות העבודה של הצוות, ובונים מהם תוך ימים כלים חכמים שיושבים על ה-<span dir="ltr" className="inline-block font-semibold text-slate-700">Google Workspace</span> שכבר יש לכם. בלי עלויות רישוי, ובלי מאמץ מיותר מהמורים.
                  </p>
                </div>

                {/* Logo / Badge */}
                <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-slate-50 p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center" id="hero_logo">
                  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-sm">
                    <defs>
                      <linearGradient id="hero-logo-grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1a73e8" />
                        <stop offset="60%" stopColor="#7d2ae8" />
                        <stop offset="100%" stopColor="#00c4cc" />
                      </linearGradient>
                    </defs>
                    <path d="M17 11C11.48 11 7 15.48 7 21C7 23.87 8.2 26.45 10.14 28.28L9.04 33.78C8.9 34.43 9.57 34.98 10.19 34.69L15.77 32.1C16.17 32.16 16.58 32.2 17 32.2C22.52 32.2 27 27.72 27 22.2C27 16.68 22.52 11 17 11Z" fill="url(#hero-logo-grad2)" opacity="0.8"/>
                    <path d="M31 15C25.48 15 21 19.48 21 25C21 25.42 21.03 25.83 21.1 26.23L18.51 31.81C18.22 32.43 18.77 33.1 19.42 32.96L24.92 31.86C26.75 33.8 29.33 35 32.2 35C37.72 35 42.2 30.52 42.2 25C42.2 19.48 37.72 15 31 15Z" fill="url(#hero-logo-grad2)"/>
                    <path d="M29 21L30.1 23.9L33 25L30.1 26.1L29 29L27.9 26.1L25 25L27.9 23.9L29 21Z" fill="#ffffff"/>
                  </svg>
                </div>
              </div>

              {/* Quick Points & CTA */}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-4 text-sm font-semibold text-slate-700">
                  <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> מערכת עובדת תוך ימים (מותאמת לתל&quot;א ולשגרות בית הספר)</span>
                  <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> אפס חיכוך לצוות — לא צריך ללמוד תוכנה חדשה</span>
                  <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> ללא עלויות רישוי שנתיות — הכול נשאר כנכס של המוסד</span>
                </div>

                <div className="w-full flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                  <a 
                    href="#showcase_section"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition active:scale-95"
                    id="hero_showcase_btn"
                  >
                    <Layers className="w-4 h-4" />
                    <span>לצפייה במערכות חיות מהשטח</span>
                  </a>
                  <a 
                    href="https://wa.me/972526947202?text=%D7%94%D7%99%D7%99%20%D7%A2%D7%95%D7%A4%D7%A8%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%9C%D7%92%D7%91%D7%99%20%D7%AA%D7%95%D7%9B%D7%A0%D7%99%D7%AA%20%D7%94%D7%93%D7%99%D7%90%D7%9C%D7%95%D7%92%20%D7%94%D7%93%D7%99%D7%92%D7%99%D7%98%D7%9C%D7%99%20(%D7%92%D7%A4%22%D7%9F%2064342).%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition active:scale-95"
                    id="hero_whatsapp_btn"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>שיחת וואטסאפ מהירה (10 דקות)</span>
                  </a>
                  <button 
                    type="button"
                    onClick={() => openContactWithTrack()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-sm transition active:scale-95 cursor-pointer"
                    id="hero_contact_btn"
                  >
                    <Phone className="w-4 h-4 text-indigo-600" />
                    <span>תיאום שיחה / הצעה</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Vertical 9:16 Explainer Video Card */}
            <div className="lg:col-span-4 flex flex-col items-center no-print" id="hero_video_wrapper">
              <div className="w-full max-w-[270px] sm:max-w-[290px] rounded-3xl bg-slate-950 p-2 shadow-xl border border-slate-200 ring-1 ring-indigo-100">
                <div className="aspect-[9/16] w-full rounded-2xl overflow-hidden bg-slate-950">
                  <video
                    src="/videos/ddialog-gefen-64342.mp4"
                    poster="/og-image.png"
                    controls
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover"
                    aria-label='סרטון הסבר קצר על תוכנית הדיאלוג הדיגיטלי גפ"ן 64342'
                  />
                </div>
              </div>
              <span className="mt-2.5 text-xs font-bold text-slate-500">
                צפו ב-33 שניות: איך זה עובד בשטח
              </span>
            </div>
          </div>
        </section>

        {/* Live In-Field Showcase (Appears directly after hero) */}
        <section className="space-y-4" id="showcase_section">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">מערכות חיות בפעולה</span>
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">ככה נראית מערכת חיה שכבר עובדת בשטח</h3>
              <p className="text-sm text-slate-500 mt-1">לחצו על כל דוגמה להתנסות חיה בנתוני דמו — בלי הרשמה:</p>
            </div>
            <button 
              onClick={() => openContactWithTrack()}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition self-start sm:self-end cursor-pointer"
            >
              רוצים כלי מותאם לבית ספרכם? דברו איתנו ←
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Row 1, Col 1: TLA Roadmap */}
            <a 
              href="https://tala.ddialog.co.il/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-300 transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-150">
                <img 
                  src="/showcase-tla.png" 
                  alt="מפת דרכים דיגיטלית לבניית תל''א" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white bg-teal-600/90 backdrop-blur-sm px-3.5 py-1.5 rounded-lg shadow">
                    <span>כניסה לאפליקציה והתנסות בדמו</span>
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
                <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-teal-800 shadow-sm border border-teal-100">
                  אפליקציה פדגוגית לתל"א
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-base md:text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    מפת דרכים דיגיטלית לבניית תל"א
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    מלווה את המחנכת צעד-אחר-צעד בבניית התל&quot;א: פירוק שלבים, צ&apos;ק-ליסטים אינטראקטיביים, מד התקדמות וסנכרון מלא מול תיקיית הדרייב של הכיתה.
                  </p>
                </div>
                <span className="text-sm font-bold text-teal-600 group-hover:translate-x-[-4px] transition-transform flex items-center gap-1 shrink-0">
                  <span>התנסות</span>
                  ←
                </span>
              </div>
            </a>

            {/* Row 1, Col 2: Shiraz Assistant */}
            <a 
              href="https://shiraz.ddialog.co.il/?v=1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-pink-300 transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-150">
                <img 
                  src="/showcase-shiraz.png" 
                  alt="סוכן תוכן וסימולציות מוסדי" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white bg-pink-600/90 backdrop-blur-sm px-3.5 py-1.5 rounded-lg shadow">
                    <span>פתיחת הסוכן בדפדפן</span>
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
                <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-pink-800 shadow-sm border border-pink-100">
                  עוזר הוראה וסוכן תוכן
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-base md:text-lg font-bold text-slate-900 group-hover:text-pink-600 transition-colors">
                    סוכן תוכן ומערכי שיעור (מודל שיראז)
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    עוזר הוראה שמכיר את שפת בית הספר: בונה מערכי שיעור, מתאים תכנים לרמות שונות בכיתה ומכין כרטיסיות וסימולציות בדקות.
                  </p>
                </div>
                <span className="text-sm font-bold text-pink-600 group-hover:translate-x-[-4px] transition-transform flex items-center gap-1 shrink-0">
                  <span>התנסות</span>
                  ←
                </span>
              </div>
            </a>

            {/* Row 2, Col 1: Live Custom Gem (Under TLA) */}
            <a 
              href="https://gemini.google.com/gem/ff93ce7e667b?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[16/9] bg-slate-900 overflow-hidden border-b border-slate-150">
                <img 
                  src="/showcase-gem.png" 
                  alt="עוזר Gems ייעודי ב-Gemini" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white bg-indigo-600/90 backdrop-blur-sm px-3.5 py-1.5 rounded-lg shadow">
                    <span>פתיחת ה-Gem ב-Gemini</span>
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
                <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-indigo-800 shadow-sm border border-indigo-100">
                  Google Gemini Gem
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-base md:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    עוזר Gems ייעודי (התנסות חיה)
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    לוקח נתונים גולמיים מהצוות על התלמיד, ומנסח מהם תוך שניות סיכום פרופיל תפקודי מקצועי, מסודר ומוכן לישיבת תל&quot;א.
                  </p>
                </div>
                <span className="text-sm font-bold text-indigo-600 group-hover:translate-x-[-4px] transition-transform flex items-center gap-1 shrink-0">
                  <span>התנסות</span>
                  ←
                </span>
              </div>
            </a>

            {/* Row 2, Col 2: DNA Diagnostic Tool / EduMap (Under Shiraz) */}
            <a 
              href="https://edumap-519fb.web.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[16/9] bg-slate-50 overflow-hidden border-b border-slate-150">
                <img 
                  src="/showcase-dna.png" 
                  alt="DNA ארגוני כלי אבחון" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white bg-emerald-600/90 backdrop-blur-sm px-3.5 py-1.5 rounded-lg shadow">
                    <span>פתיחת כלי האבחון בדפדפן</span>
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
                <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-emerald-800 shadow-sm border border-emerald-100">
                  כלי אבחון ארגוני
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-base md:text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    DNA ארגוני - כלי אבחון
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    מיפוי מהיר לצוות ולהנהלה: מזהה חוזקות, צווארי בקבוק ואתגרים בתהליכי העבודה ובתרבות הארגונית של בית הספר.
                  </p>
                </div>
                <span className="text-sm font-bold text-emerald-600 group-hover:translate-x-[-4px] transition-transform flex items-center gap-1 shrink-0">
                  <span>התנסות</span>
                  ←
                </span>
              </div>
            </a>

            {/* Row 3, Card 1: Roshaket Academic Pace & Calm Demo */}
            <a 
              href="https://roshaket.web.app/?demo=1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all duration-300 block cursor-pointer"
            >
              <div className="relative aspect-[16/9] bg-slate-50 overflow-hidden border-b border-slate-150">
                <img 
                  src="/showcase-roshaket.svg" 
                  alt="ראשקט (Roshaket) - ניהול קצב למידה ושקט נפשי (דמו)" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white bg-indigo-600/90 backdrop-blur-sm px-3.5 py-1.5 rounded-lg shadow">
                    <span>כניסה להתנסות בדמו חי</span>
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
                <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-indigo-800 shadow-sm border border-indigo-100">
                  ניהול קצב למידה ושקט נפשי
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="inline-block text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full mb-1.5">
                    התנסות חיה בנתוני דמו
                  </span>
                  <h4 className="text-base md:text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    ראשקט (Roshaket) — עוזר סמסטר וקצב למידה
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    מחזיר ללומדים ולצוותים שליטה ושקט נפשי מול עומס והתראות: חישוב קצב שבועי בזמן אמת, מעקב משימות וסנכרון חכם ליומן Google.
                  </p>
                </div>
                <span className="text-sm font-bold text-indigo-600 group-hover:translate-x-[-4px] transition-transform flex items-center gap-1 shrink-0">
                  <span>התנסות</span>
                  ←
                </span>
              </div>
            </a>

            {/* Row 3, Card 2: Avivim School Dashboard Demo */}
            <a 
              href="https://avivim.ddialog.co.il/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-300 block cursor-pointer"
            >
              <div className="relative aspect-[16/9] bg-slate-50 overflow-hidden border-b border-slate-150">
                <img 
                  src="/showcase-avivim.svg" 
                  alt="לוח בקרה ומענה הנהלה - בית ספר אביבים (דמו)" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white bg-purple-600/90 backdrop-blur-sm px-3.5 py-1.5 rounded-lg shadow">
                    <span>כניסה ללוח הבקרה (דמו חי)</span>
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
                <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-purple-800 shadow-sm border border-purple-100">
                  דשבורד הנהלה וניהול צוות
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="inline-block text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full mb-1.5">
                    התנסות חיה בנתוני דמו
                  </span>
                  <h4 className="text-base md:text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                    לוח בקרה ומענה הנהלה — בית ספר אביבים
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    מבט על מהודק להנהלה: ריכוז דיווחי ישיבות, מעקב פניות צוות, גרפים אינטראקטיביים ורשימות משימות חיות המתעדכנות בזמן אמת.
                  </p>
                </div>
                <span className="text-sm font-bold text-purple-700 group-hover:translate-x-[-4px] transition-transform flex items-center gap-1 shrink-0">
                  <span>התנסות</span>
                  ←
                </span>
              </div>
            </a>

          </div>
        </section>

        {/* 4 Crisp Pain-to-Solution Points - Full-Width Interactive Banners */}
        <section className="space-y-6" id="pain_points_section">
          <div className="space-y-2">
            <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider block">מה זה פותר בשטח?</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">4 מענים מדויקים לאתגרים בבית הספר</h3>
          </div>

          <div className="space-y-4" id="pain_points_list">
            
            {/* Banner 1 */}
            <div className="group bg-white p-6 md:p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-rose-300 hover:bg-gradient-to-l hover:from-rose-50/30 hover:to-white transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-default">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-rose-100 transition-all duration-300 shadow-sm">
                  <Flame className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl font-bold text-slate-900 group-hover:text-rose-700 transition-colors">
                    עומס ושחיקת מורים
                  </h4>
                  <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
                    אוטומציה חכמה של בדיקות, מחוונים, מענה להורים ותכנון שיעורים – מחזירים לצוות שליטה, שקט נפשי ושעות פנאי יקרות מחוץ למסך.
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold px-3.5 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-100 shrink-0 self-start md:self-center">
                שליטה ושקט מחוץ למסך
              </span>
            </div>

            {/* Banner 2 */}
            <div className="group bg-white p-6 md:p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-indigo-300 hover:bg-gradient-to-l hover:from-indigo-50/30 hover:to-white transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-default">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300 shadow-sm">
                  <BrainCircuit className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    פיתוח משותף של כלים וסוכנים למוסד
                  </h4>
                  <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
                    בגישת &quot;מודל המאמן&quot; (נלמד ונשחרר) – מפתחים יחד עם הצוות כלים וסוכנים שבונים מסוגלות עצמית ועצמאות, כך שהיכולת נשארת בידי המורים גם כשהמסך נכבה.
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 shrink-0 self-start md:self-center">
                נכסים פדגוגיים למוסד
              </span>
            </div>

            {/* Banner 3 */}
            <div className="group bg-white p-6 md:p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-300 hover:bg-gradient-to-l hover:from-emerald-50/30 hover:to-white transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-default">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-300 shadow-sm">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    הקלה משמעותית בכתיבת תל"א
                  </h4>
                  <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
                    כמו &quot;מודל הגשר&quot; – טכנולוגיה שנותנת כנפיים ומסירה חסמים: הגדרת יעדים פדגוגיים, פישוט טקסטים והנגשה דינמית המותאמת לחינוך המיוחד ולכיתות שילוב.
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 shrink-0 self-start md:self-center">
                מענה דיפרנציאלי לכל לומד
              </span>
            </div>

            {/* Banner 4 */}
            <div className="group bg-white p-6 md:p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-amber-300 hover:bg-gradient-to-l hover:from-amber-50/30 hover:to-white transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-default">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-amber-100 transition-all duration-300 shadow-sm">
                  <PiggyBank className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                    אפס עלויות רישוי שנתיות
                  </h4>
                  <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
                    הקניית מיומנויות בסביבות עבודה רחבות ללא תשלום (Google AI Studio, NotebookLM וחשבונות חינוך) – יציבות פדגוגית קבועה ללא תקציבי עתק.
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100 shrink-0 self-start md:self-center">
                חיסכון תקציבי קבוע
              </span>
            </div>

          </div>
        </section>

        {/* 3 Tracks - Compact & Action Oriented */}
        <section className="space-y-4" id="collaboration_tracks_section">
          <div className="space-y-1">
            <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider block">איך מתחילים לעבוד יחד?</span>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">בחרו את המסלול המתאים לבית ספרכם (ניתן להזמין בגפ&quot;ן – תוכנית 64342)</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5" id="collaboration_tracks_grid">
            
            {/* Track A */}
            <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-blue-600 uppercase">מסלול 1 · הדלת (חד-פעמי / קצר)</span>
                <h4 className="text-lg font-bold text-slate-900">פיילוט של כאב אחד (מפגש הדגמה ובנייה ראשונה)</h4>
                <p className="text-xs font-semibold text-slate-500">
                  למי זה מתאים: הנהלה או צוות שרוצים לראות תוצאה אמיתית לפני שמתחייבים לתהליך.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  בוחרים יחד כאב ראש אחד בוער בבית הספר (טופסולוגיה, מעקב ישיבות, כתיבת תל&quot;א או דוח תקופתי) — ויוצאים עם כלי עובד ראשון שממחיש לצוות איך זה עובד בשטח.
                </p>
              </div>
              <button 
                onClick={() => openContactWithTrack("מסלול א': פיילוט של כאב אחד (חד-פעמי)")}
                className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-bold rounded-xl border border-slate-200 transition cursor-pointer"
              >
                תיאום מפגש פיילוט
              </button>
            </div>

            {/* Track B */}
            <div className="bg-white p-5 rounded-2xl border-2 border-indigo-600 shadow-md flex flex-col justify-between space-y-4 relative">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-600 uppercase">מסלול 2 · המסלול המוביל</span>
                  <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full font-bold shrink-0">8 מפגשים</span>
                </div>
                <h4 className="text-lg font-bold text-slate-900">קפסולת בנייה והטמעה (צוות חלוץ)</h4>
                <p className="text-xs font-semibold text-indigo-700/80">
                  למי זה מתאים: צוות מוביל (הנהלה, רכזים ומחנכות) שרוצה להפוך רעיונות ושיטות פדגוגיות לכלים יומיומיים.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  לא &quot;קורס פרומפטים&quot; — אלא 8 מפגשים מעשיים שבהם בונים יחד את המערכות והעוזרים החיים של בית הספר, בודקים אותם בשטח מול מורים ותלמידים, ויוצרים הצלחות קטנות שמושכות את שאר חדר המורים להצטרף מעצמו.
                </p>
              </div>
              <button 
                onClick={() => openContactWithTrack("מסלול ב': קפסולת בנייה והטמעה (8 מפגשים)")}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition shadow-sm cursor-pointer"
              >
                תיאום קפסולה לבית הספר
              </button>
            </div>

            {/* Track C */}
            <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-purple-600 uppercase">מסלול 3 · הסקייל המוסדי (שנתי)</span>
                <h4 className="text-lg font-bold text-slate-900">מערכת התפעול החיה של בית הספר (ליווי שנתי)</h4>
                <p className="text-xs font-semibold text-slate-500">
                  למי זה מתאים: בתי ספר, רשתות ואגפי חינוך שרוצים להחליף בירוקרטיה ומערכות &quot;מתות&quot; בתשתית דיגיטלית חיה.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  הקמה ותחזוקה של פורטל בית-ספרי מותאם אישית — לוח בקרה להנהלה, מעקב פניות ומשימות, כלי תל&quot;א ופדגוגיה מותאמים, והטמעה רציפה לצוות לאורך השנה על גבי סביבת Google הבית-ספרית (באפס חשיפת מידע רגיש).
                </p>
              </div>
              <button 
                onClick={() => openContactWithTrack("מסלול ג': מערכת התפעול החיה של בית הספר (ליווי שנתי)")}
                className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-bold rounded-xl border border-slate-200 transition cursor-pointer"
              >
                תיאום מתווה שנתי
              </button>
            </div>

          </div>
        </section>

        {/* Contact Trigger Button */}
        <div className="flex justify-center my-6 no-print" id="contact_trigger_above_syllabus_container">
          <button 
            type="button"
            onClick={() => setIsContactOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 hover:from-blue-700 hover:via-indigo-700 hover:to-indigo-800 text-white font-extrabold text-sm shadow-md hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
          >
            <Mail className="w-4 h-4 text-indigo-100 group-hover:scale-110 transition-transform" />
            <span>תיאום שיחת ייעוץ והתאמה אישית לבית הספר • צור קשר</span>
          </button>
        </div>

        {/* Learning Map - Syllabus Interactive Section */}
        <section className="space-y-8" id="syllabus_section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">פילוח מתווה ההרצאות</span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">מפת הלמידה: 8 מפגשים אסטרטגיים</h3>
              <p className="text-slate-500 text-sm">רצף למידה שימושי, מנוסח מנקודת מבט של הערך הפרקטי שהצוות שלכם יקבל בשטח:</p>
            </div>
            
            {/* Collapse/Expand All Helpers */}
            <div className="flex gap-2.5 no-print" id="syllabus_controls">
              <button 
                onClick={expandAll}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 hover:bg-indigo-100 active:scale-95 transition-all cursor-pointer"
              >
                הרחב הכל
              </button>
              <button 
                onClick={collapseAll}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 active:scale-95 transition-all cursor-pointer"
              >
                צמצם הכל
              </button>
            </div>
          </div>

          {/* Interactive Accordion Map */}
          <div className="space-y-4 max-w-4xl mx-auto" id="syllabus_accordion">
            {sessions.map((session) => {
              const isOpen = !!openSessions[session.id];
              const openContactWithTrack = (trackName?: string) => {
    if (trackName) {
      setFormData((prev) => ({ ...prev, track: trackName }));
    }
    setIsContactOpen(true);
  };

  return (
                <div 
                  key={session.id}
                  className={`bg-white rounded-2xl border transition-all duration-300 ${
                    isOpen ? "border-indigo-200 ring-4 ring-indigo-50/50 shadow-md" : "border-slate-100 shadow-sm hover:border-slate-300"
                  }`}
                  id={`session_card_${session.id}`}
                >
                  {/* Summary/Header row */}
                  <button 
                    onClick={() => toggleSession(session.id)}
                    className="w-full p-4 md:p-5 text-right flex justify-between items-center gap-4 hover:bg-slate-50/50 transition-colors cursor-pointer rounded-2xl focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className={`w-8 h-8 rounded-full font-bold text-sm flex items-center justify-center transition-colors ${
                        isOpen ? "bg-indigo-600 text-white" : "bg-indigo-50 text-indigo-700"
                      }`}>
                        {session.id}
                      </span>
                      <span className="font-bold text-slate-900 text-base md:text-lg">{session.title}</span>
                    </div>
                    
                    {/* Toggle Indicator Arrow */}
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 transform accordion-icon ${
                      isOpen ? "rotate-180 text-indigo-600" : ""
                    }`} />
                  </button>

                  {/* Body Content with Print Support */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: isOpen ? "auto" : 0, 
                      opacity: isOpen ? 1 : 0 
                    }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden accordion-content print:!block print:!h-auto print:!opacity-100"
                  >
                    <div className="px-5 pb-5 pt-1 border-t border-slate-50 space-y-4 bg-slate-50/20">
                      
                      {/* Inner info grid */}
                      <div className="grid md:grid-cols-12 gap-3 pt-2 text-base leading-relaxed text-slate-700">
                        <div className="md:col-span-3 text-slate-500 font-bold flex items-center gap-1.5 md:flex-col md:items-start md:gap-1">
                          <span className="inline-block bg-slate-100 text-slate-700 p-1 rounded">💼</span>
                          <span>הערך הפרקטי לצוות: </span>
                        </div>
                        <div className="md:col-span-9 bg-white p-3.5 rounded-xl border border-slate-100">
                          <p className="text-slate-700 font-medium">{session.value}</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-12 gap-3 text-base leading-relaxed text-slate-700">
                        <div className="md:col-span-3 text-indigo-600 font-bold flex items-center gap-1.5 md:flex-col md:items-start md:gap-1">
                          <span className="inline-block bg-indigo-50 text-indigo-700 p-1 rounded">✨</span>
                          <span>תוצר המפגש: </span>
                        </div>
                        <div className="md:col-span-9 bg-indigo-50/30 p-3.5 rounded-xl border border-indigo-100/50">
                          <p className="text-indigo-950 font-bold">{session.deliverable}</p>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Flexibility Info Box */}
          <div className="max-w-4xl mx-auto space-y-4" id="info_boxes_container">
            <div className="bg-amber-50 rounded-2xl p-5 md:p-6 border border-amber-200 flex gap-4 items-start" id="flexibility_box">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-xl font-bold shrink-0">
                💡
              </div>
              <div>
                <h5 className="font-bold text-slate-900 text-lg md:text-xl">גמישות פדגוגית מוחלטת בהתאמה אליך</h5>
                <p className="text-base text-slate-700 leading-relaxed mt-2">
                  אנו מבינים שלכל בית ספר אפיון, ערכים וחזון ייחודי משלו. התוכנית מתאפיינת בגמישות מלאה – ניתן להתאים את הדגשים, קצב הלמידה והתכנים המעשיים כך שישתלבו בצורה הרמונית עם רוח בית הספר והמטרות השנתיות שאת/ה כמנהל/ת מציב/ה.
                </p>
              </div>
            </div>

            {/* Special Ed / IEP Box */}
            <div className="bg-emerald-50 rounded-2xl p-5 md:p-6 border border-emerald-200 flex gap-4 items-start" id="special_ed_box">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xl font-bold shrink-0">
                🌟
              </div>
              <div>
                <h5 className="font-bold text-slate-900 text-lg md:text-xl">התאמה מיוחדת לחינוך מיוחד, כיתות שילוב וכתיבת תל"א</h5>
                <p className="text-base text-slate-700 leading-relaxed mt-2">
                  בתי ספר רבים משלבים בתוכנית סדנאות ייעודיות לצוותי חינוך מיוחד ומתי"א. אנו מתמקדים בהפחתת העומס הבירוקרטי באמצעות בניית מודלים מותאמים לכתיבה יעילה ובטוחה של יעדי תוכניות לימודים אישיות (תל"א), פישוט והנגשת טקסטים, ופיתוח עזרים חזותיים מותאמים ללמידה מונגשת.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ / Chatbot Section */}
        <section className="space-y-8 max-w-4xl mx-auto" id="faq_section">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">התנסות מעשית בבינה מלאכותית</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">יש לכם שאלות? שאלו את העוזר הדיגיטלי שלנו</h3>
            <p className="text-slate-600 text-base md:text-lg">
              במקום לקרוא שאלות ותשובות יבשות, אתם מוזמנים להתנסות בבוט ה-AI של התוכנית. הוא עונה על הכל:
            </p>
          </div>

          {/* Inline Chat Container */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden flex flex-col h-[500px]" id="inline_chat_container">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 p-4 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-base animate-pulse">🤖</div>
                <div>
                  <h4 className="font-bold text-sm">העוזר הדיגיטלי - הדיאלוג הדיגיטלי</h4>
                  <p className="text-[10px] text-indigo-100">מענה ממוקד לשאלות מנהלים ורכזים על התוכנית</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-xs text-indigo-100 font-bold">פעיל</span>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 flex flex-col" id="inline_chat_messages">
              {chatMessages.map((msg, index) => {
                const isUser = msg.role === "user";
                const openContactWithTrack = (trackName?: string) => {
    if (trackName) {
      setFormData((prev) => ({ ...prev, track: trackName }));
    }
    setIsContactOpen(true);
  };

  return (
                  <div 
                    key={index}
                    className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-2.5`}
                  >
                    {!isUser && (
                      <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-sm shrink-0">🤖</div>
                    )}
                    <div className={`p-3.5 rounded-2xl max-w-[80%] text-base leading-relaxed ${
                      isUser 
                        ? "bg-indigo-600 text-white rounded-tl-none font-medium shadow-sm" 
                        : "bg-white text-slate-800 border border-slate-100 rounded-tr-none shadow-sm"
                    }`}>
                      <p className="whitespace-pre-line">{msg.parts[0].text}</p>
                    </div>
                  </div>
                );
              })}
              {isChatLoading && (
                <div className="flex justify-start items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-sm">🤖</div>
                  <div className="bg-white border border-slate-100 p-3.5 rounded-2xl rounded-tr-none shadow-sm flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Questions Chips */}
            <div className="p-3 bg-white border-t border-slate-100 flex flex-wrap gap-2 overflow-x-auto shrink-0">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  disabled={isChatLoading}
                  className="px-3.5 py-1.5 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 border border-indigo-100/50 rounded-full text-sm font-bold transition cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Chat Input */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (chatInput.trim()) {
                  handleSendMessage(chatInput);
                }
              }}
              className="p-3 bg-white border-t border-slate-100 flex gap-2 shrink-0"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={isChatLoading}
                placeholder={isChatLoading ? "העוזר הדיגיטלי כותב תשובה..." : "הקלידו שאלה פה (למשל: כמה מפגשים יש?)..."}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-base focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none disabled:bg-slate-50 disabled:text-slate-400"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isChatLoading}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition cursor-pointer active:scale-95 disabled:opacity-50 flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </section>

        {/* Contact Trigger Button */}
        {/* Social Proof & Testimonials Section */}
        <section className="space-y-6 max-w-5xl mx-auto py-6" id="testimonials_section">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">מה אומרים בשטח?</span>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">קולות מחדר המורים ומההנהלה</h3>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">
              בתי ספר שבהם ה-AI כבר עבר משלב הרעיונות לכלים אמיתיים שמקלים על היומיום:
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-150 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition">
              <div className="space-y-3">
                <div className="flex text-amber-400 text-sm">★★★★★</div>
                <p className="text-slate-700 text-sm md:text-base leading-relaxed italic">
                  &quot;הבנייה של עוזר התל&quot;א המותאם לבית הספר הפכה תהליך מורכב וארוך לכלי עבודה מדויק ונגיש לצוות. זה חוסך לנו זמן יקר ומאפשר התאמה אישית טובה יותר לכל תלמיד.&quot;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center text-sm">נג</div>
                <div>
                  <div className="font-bold text-slate-900 text-xs">נאדין ג&apos;באלי</div>
                  <div className="text-[11px] text-slate-500">רכזת ומדריכה פדגוגית • בי&quot;ס &quot;אדם&quot; – בית ברל (חינוך מיוחד)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-center my-6 no-print" id="contact_trigger_above_developers_container">
          <button 
            type="button"
            onClick={() => setIsContactOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 hover:from-blue-700 hover:via-indigo-700 hover:to-indigo-800 text-white font-extrabold text-sm shadow-md hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
          >
            <Mail className="w-4 h-4 text-indigo-100 group-hover:scale-110 transition-transform" />
            <span>תיאום שיחת ייעוץ והתאמה אישית לבית הספר • צור קשר</span>
          </button>
        </div>

        {/* Instructor & Contact Detail */}
        <section className="border-t border-slate-200 pt-10" id="contact_section">
          <div className="bg-white rounded-3xl p-6 md:p-12 border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-50 rounded-br-3xl -z-10 opacity-60"></div>
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="space-y-5 flex-1 text-center md:text-right">
                <div>
                  <span className="text-sm font-bold text-indigo-600 uppercase tracking-widest block mb-1">מפתח ומנחה התוכנית</span>
                  <h4 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                    עופר קאופמן
                  </h4>
                  <p className="text-sm font-semibold text-slate-500 pt-0.5">מומחה בהטמעת פדגוגיה דיגיטלית, בינה חינוכית וליווי מוסדות חינוך</p>
                </div>
                
                <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                  מרצה ומלווה מוסדות חינוך, הנהלות ורשויות מקומיות. מביא איתו ניסיון עשיר, פרקטי ונגיש בשטח בליווי צוותי חינוך ופיתוח פתרונות מותאמים אישית (כולל מענה ייעודי לחינוך מיוחד, כיתות שילוב ותל&quot;א), תוך הבנה עמוקה של צרכי מנהלים ומורים בעבודת השטח היומיומית. כל הכלים בתוכנית נבנים ברוח עקרונות <strong>UED (עיצוב מעצים משתמש – מכון UED)</strong>: טכנולוגיה שקטה שעומדת ברקע ומחזירה לצוותי החינוך את הזמן, הסמכות והנוכחות האנושית בכיתה.
                </p>

                {/* Direct Action badged communication list */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 pt-2" id="contact_badges">
                  
                  {/* Phone dial connection */}
                  <a 
                    href="tel:052-6947202" 
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-base text-slate-800 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl border border-slate-200 transition duration-150 shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-indigo-600" />
                    <span className="font-bold">052-6947202</span>
                  </a>

                  {/* Mail to response */}
                  <a 
                    href="mailto:ofer@ddialog.co.il" 
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-base text-slate-800 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl border border-slate-200 transition duration-150 shadow-sm"
                  >
                    <Mail className="w-4 h-4 text-indigo-600" />
                    <span className="font-bold">ofer@ddialog.co.il</span>
                  </a>

                  {/* Program Number */}
                  <div 
                    className="inline-flex items-center justify-between gap-3 px-5 py-2.5 text-base text-indigo-800 bg-indigo-50 rounded-xl border border-indigo-100 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-indigo-600" />
                      <span className="font-bold">תוכנית גפ"ן 64342</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 mt-16 border-t border-slate-800 no-print" id="app_footer_section">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-slate-800/60 px-3 py-1 rounded-full text-xs text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>עודכן לשנת 2026</span>
          </div>
          <p className="text-sm">הדיאלוג הדיגיטלי (מספר תוכנית בגפ"ן: 64342) • מפתח ומנחה שותף: עופר קאופמן</p>
          <p className="text-xs text-slate-600">כל הזכויות שמורות © 2026. עיצוב ופיתוח כלים פדגוגיים מתקדמים.</p>
        </div>
      </footer>


      {/* ====================================================================
          DEDICATED 1-PAGE EXECUTIVE BROCHURE (PRINT & PDF ONE-PAGER)
          Engineered to fit strictly on a single crisp A4 page for school principals
          ==================================================================== */}
      <div className="print-only text-right" dir="rtl" id="executive_print_brochure">
        <div className="one-pager-container">
          
          {/* 1. Header & Gefen Badges */}
          <div className="border-b-2 border-indigo-600 pb-2 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900 leading-none">הדיאלוג הדיגיטלי</h1>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  פדגוגיה חכמה לצוותי חינוך
                </span>
              </div>
              <p className="text-[11px] font-bold text-slate-600 mt-1">
                הטמעת בינה ככלי עבודה פדגוגי בידי המורים • פיתוח עוזרי הוראה ונכסים מוסדיים קבועים
              </p>
            </div>
            <div className="text-left shrink-0">
              <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-400 font-black text-xs px-2.5 py-1 rounded shadow-xs">
                מאושר גפ"ן (מענה 64342) • מסלול ירוק
              </span>
              <p className="text-[10px] text-slate-500 font-bold mt-0.5">סל: חדשנות ויזמות פדגוגית</p>
            </div>
          </div>

          {/* 2. Executive Value Banner */}
          <div className="bg-slate-50 border border-indigo-200 rounded-lg p-2.5 my-2">
            <h2 className="text-xs font-black text-indigo-950 mb-0.5">
              במקום הרצאות תיאורטיות – מטמיעים בצוות כלי עבודה אמיתיים שחוסכים שעות עבודה שבועיות
            </h2>
            <p className="text-[10.5px] text-slate-700 leading-relaxed">
              תוכנית יישומית המכשירה מורים והנהלות לייעל משימות שוחקות (בדיקות, מחוונים, ניסוחים רגישים להורים וסיכומי ישיבות), ולפתח עוזרי הוראה מוסדיים קבועים — ללא עלויות רישוי שנתיות ובהתאמה מלאה להנחיות משרד החינוך.
            </p>
          </div>

          {/* 3. Four Core Pillars / Pain-to-Solution */}
          <div className="my-1.5">
            <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-indigo-600 rounded-xs"></span>
              4 מענים מדויקים לאתגרי בית הספר:
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="border border-slate-200 rounded p-2 bg-white">
                <div className="font-extrabold text-[11px] text-slate-900 mb-0.5">⏱️ חיסכון מיידי בזמן והפחתת שחיקה</div>
                <p className="text-[10px] text-slate-600 leading-snug">
                  אוטומציה של ניירת, מענה להורים, מחוונים ותכנון שיעורים — מחזירים לצוות שעות פנאי יקרות.
                </p>
              </div>
              <div className="border border-slate-200 rounded p-2 bg-white">
                <div className="font-extrabold text-[11px] text-slate-900 mb-0.5">🏛️ נכסים פדגוגיים קבועים למוסד</div>
                <p className="text-[10px] text-slate-600 leading-snug">
                  לא רק צורכים טכנולוגיה – מפתחים יחד עם הצוות עוזרי הוראה וסוכנים מותאמים שנשארים בבית הספר.
                </p>
              </div>
              <div className="border border-slate-200 rounded p-2 bg-white">
                <div className="font-extrabold text-[11px] text-slate-900 mb-0.5">🎯 מענה דיפרנציאלי, שילוב ותל"א</div>
                <p className="text-[10px] text-slate-600 leading-snug">
                  הגדרת יעדים ממוקדים לחינוך מיוחד, פישוט טקסטים ללומדים מתקשים והנגשה מותאמת לכיתות הטרוגניות.
                </p>
              </div>
              <div className="border border-slate-200 rounded p-2 bg-white">
                <div className="font-extrabold text-[11px] text-slate-900 mb-0.5">💰 יציבות תקציבית ואפס עלויות רישוי</div>
                <p className="text-[10px] text-slate-600 leading-snug">
                  עבודה בסביבות פתוחות ומאובטחות (NotebookLM וחשבונות חינוך) — ללא צורך במנויים בתשלום.
                </p>
              </div>
            </div>
          </div>

          {/* 4. Three Collaboration Tracks */}
          <div className="my-1.5">
            <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-indigo-600 rounded-xs"></span>
              מסלולי הפעלה לבחירת המוסד (תקציב גפ"ן):
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <div className="border border-slate-200 rounded p-2 bg-slate-50/70">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-bold text-[10.5px] text-slate-900">א' • הרצאת השראה</span>
                  <span className="text-[8.5px] font-bold text-blue-700 bg-blue-100 px-1 py-0.2 rounded">חד-פעמי</span>
                </div>
                <p className="text-[9.5px] text-slate-600 leading-snug">
                  מפגש ממוקד לכלל הצוות לפתיחת הראש, חשיפת כלים פדגוגיים חכמים והפגת חסמים ראשוניים.
                </p>
              </div>
              <div className="border-1.5 border-indigo-600 rounded p-2 bg-indigo-50/50 shadow-xs">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-black text-[10.5px] text-indigo-950">ב' • מודל קפסולה</span>
                  <span className="text-[8.5px] font-black text-white bg-indigo-600 px-1.5 py-0.2 rounded">המסלול המוביל</span>
                </div>
                <p className="text-[9.5px] text-indigo-900 leading-snug font-medium">
                  השתלמות מעשית לצוות מוביל (רכזים ומחנכות, 8 מפגשים) לבניית עוזרי הוראה ונכסים לבית הספר.
                </p>
              </div>
              <div className="border border-slate-200 rounded p-2 bg-slate-50/70">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-bold text-[10.5px] text-slate-900">ג' • ליווי שנתי</span>
                  <span className="text-[8.5px] font-bold text-purple-700 bg-purple-100 px-1 py-0.2 rounded">שנתי מתמשך</span>
                </div>
                <p className="text-[9.5px] text-slate-600 leading-snug">
                  הטמעת שגרות עבודה חכמות במערכות המוסד (Google Workspace / Drive / צפונט) וליווי פדגוגי.
                </p>
              </div>
            </div>
          </div>

          {/* 5. Condensed 8-Session Table */}
          <div className="my-1.5">
            <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-3 bg-indigo-600 rounded-xs"></span>
                מתווה 8 המפגשים (תמצית סילבוס מודל קפסולה):
              </span>
              <span className="text-[9.5px] font-bold text-slate-500">כל מפגש מייצר תוצר פדגוגי מיידי בידי הצוות</span>
            </h3>
            <div className="grid grid-cols-2 gap-x-2.5 gap-y-1 text-[9.5px] border border-slate-200 rounded p-2 bg-white">
              <div className="flex items-start gap-1">
                <span className="font-black text-indigo-700 shrink-0">1.</span>
                <span><strong>מפגש פתיחה:</strong> דיאלוג חדש בחדר המורים, הפגת חששות והתנסות מעשית ראשונה.</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-black text-indigo-700 shrink-0">2.</span>
                <span><strong>מפנים זמן:</strong> ייעול משימות שוטפות, ניסוחים רגישים להורים וסיכומי ישיבות מהירים.</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-black text-indigo-700 shrink-0">3.</span>
                <span><strong>שפה פדגוגית מדויקת:</strong> בניית מערכי שיעור, דיפרנציאציה ומחווני הערכה מעצימים.</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-black text-indigo-700 shrink-0">4.</span>
                <span><strong>למידה בטוחה (NotebookLM):</strong> עבודה סגורה ומדויקת על ספרי הלימוד ותוכניות המשרד.</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-black text-indigo-700 shrink-0">5.</span>
                <span><strong>עוזרי הוראה קבועים:</strong> פיתוח עוזר תל"א לחינוך מיוחד ועוזרים כיתתיים למוסד.</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-black text-indigo-700 shrink-0">6.</span>
                <span><strong>המחשה ויזואלית:</strong> הפקת מצגות, כרזות ועזרי למידה מעוררי סקרנות אצל התלמידים.</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-black text-indigo-700 shrink-0">7.</span>
                <span><strong>יישום בכיתה:</strong> התנסות מעשית מול תלמידים, התאמת הקצב ודיוק משוב מהשטח.</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-black text-indigo-700 shrink-0">8.</span>
                <span><strong>מצפן מוסדי:</strong> גיבוש קוד אתי בית-ספרי, שמירה על פרטיות ותערוכת תוצרי שיא.</span>
              </div>
            </div>
          </div>

          {/* 6. Footer, Ordering in Gefen & Direct Contact */}
          <div className="border-t-2 border-indigo-600 pt-2 mt-1 flex items-center justify-between text-[10.5px]">
            <div>
              <span className="font-black text-slate-900">מפתח ומנחה התוכנית: עופר קאופמן</span>
              <span className="text-slate-600 mr-1.5">• מומחה בהטמעת פדגוגיה דיגיטלית ובינה בחינוך</span>
              <div className="text-[9.5px] text-slate-500 font-medium">
                להזמנה בגפ"ן: מערכת גפ"ן &gt; מענה <strong>64342</strong> (מסלול ירוק) &gt; או בתיאום ישיר מול המנחה
              </div>
            </div>
            <div className="flex flex-col items-end gap-0.5 font-bold text-indigo-900 shrink-0">
              <span className="text-xs font-black text-slate-900">052-6947202 📞</span>
              <span>ofer@ddialog.co.il ✉️</span>
              <span className="text-[9.5px] text-slate-500">אתר: ddialog.co.il 🌐</span>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Chatbot - Positioned on Bottom Right */}
      <div className="fixed bottom-6 right-6 z-50 no-print font-sans hidden md:block" id="floating_chatbot_widget" dir="rtl">
        <AnimatePresence>
          {isChatFloatingOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl border border-slate-150 shadow-2xl overflow-hidden flex flex-col w-[350px] md:w-[385px] h-[500px] mb-4 origin-bottom-right"
              id="floating_chat_card"
            >
              {/* Floating Chat Header */}
              <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 p-4 text-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-base">🤖</div>
                  <div>
                    <h4 className="font-bold text-sm">העוזר הדיגיטלי</h4>
                    <p className="text-[10px] text-indigo-100">שאלות ותשובות גפ"ן 64342</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsChatFloatingOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 flex flex-col" id="floating_chat_messages">
                {chatMessages.map((msg, index) => {
                  const isUser = msg.role === "user";
                  const openContactWithTrack = (trackName?: string) => {
    if (trackName) {
      setFormData((prev) => ({ ...prev, track: trackName }));
    }
    setIsContactOpen(true);
  };

  return (
                    <div 
                      key={index}
                      className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-2`}
                    >
                      {!isUser && (
                        <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-xs shrink-0">🤖</div>
                      )}
                      <div className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                        isUser 
                          ? "bg-indigo-600 text-white rounded-tl-none font-medium shadow-sm" 
                          : "bg-white text-slate-800 border border-slate-100 rounded-tr-none shadow-sm"
                      }`}>
                        <p className="whitespace-pre-line">{msg.parts[0].text}</p>
                      </div>
                    </div>
                  );
                })}
                {isChatLoading && (
                  <div className="flex justify-start items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-xs">🤖</div>
                    <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tr-none shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Questions Chips */}
              <div className="p-2.5 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto shrink-0 select-none">
                {quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    disabled={isChatLoading}
                    className="px-2.5 py-1.5 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 border border-indigo-100/50 rounded-full text-[10px] font-bold transition cursor-pointer active:scale-95 disabled:opacity-50 whitespace-nowrap"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (chatInput.trim()) {
                    handleSendMessage(chatInput);
                  }
                }}
                className="p-3 bg-white border-t border-slate-100 flex gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isChatLoading}
                  placeholder="הקלד/י שאלה פה..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none disabled:bg-slate-50"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isChatLoading}
                  className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition cursor-pointer active:scale-95 disabled:opacity-50 flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Bubble Button Group - Bot at extreme right, hint to its left */}
        <div className="flex flex-row-reverse items-center justify-end gap-3">
          <button
            onClick={() => setIsChatFloatingOpen(!isChatFloatingOpen)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 hover:from-blue-700 hover:via-indigo-700 hover:to-indigo-800 text-white shadow-2xl hover:shadow-indigo-300 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center relative group border-0 outline-none shrink-0"
            id="floating_chat_bubble_btn"
          >
            {isChatFloatingOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <div className="relative">
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white animate-ping"></span>
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white"></span>
                <span className="text-xl">🤖</span>
              </div>
            )}
          </button>

          {!isChatFloatingOpen && (
            <motion.div 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="bg-white/95 backdrop-blur-sm border border-indigo-100 shadow-lg px-3.5 py-2 rounded-full text-xs font-bold text-indigo-900 cursor-pointer hidden sm:flex items-center gap-1.5 hover:bg-white hover:shadow-xl transition"
              onClick={() => setIsChatFloatingOpen(true)}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>יש שאלות על גפ"ן? שאלו אותי</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
