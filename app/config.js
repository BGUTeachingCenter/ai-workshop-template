// בחירת ה-backend ופרטי החיבור. זה הקובץ היחיד שמשנים כדי לעבור ממצב הדגמה לבסיס נתונים.
//
// "mock"     - מצב הדגמה: הכול נשמר ב-localStorage של הדפדפן, בלי שרת ובלי חשבון ענן.
//              מתאים להצצה, לתרגול ולהדגמה. כל דפדפן רואה רק את הנתונים של עצמו.
// "firebase" - מצב בסיס נתונים: כניסה ונתונים משותפים בענן (Firebase), כך שהמנחה
//              פותח יחידה במחשב שלו והמשתתפים רואים אותה אצלם.
//
// כדי להפעיל Firebase (המדריך המלא: DATABASE.md):
//   (1) למלא את firebaseConfig למטה,
//   (2) לקבוע WORKSHOP_PASSWORD,
//   (3) לשים את האימייל שלך ב-ADMIN_EMAILS (וגם ב-firestore.rules),
//   (4) לשנות את BACKEND ל-"firebase". שאר הקוד לא משתנה.
export const BACKEND = "mock"; // "mock" | "firebase"

// קטע ההגדרות מהקונסולה של Firebase:
// Project settings ← General ← Your apps ← (אפליקציית Web) ← SDK setup and configuration ← Config.
// מעתיקים את הערכים כפי שהם. ה-apiKey כאן אינו סוד - הוא נשלח לדפדפן ממילא;
// ההגנה על הנתונים היא בכללי האבטחה (firestore.rules).
export const firebaseConfig = {
  apiKey: "",            // למשל "AIza..."
  authDomain: "",        // למשל "my-workshop.firebaseapp.com"
  projectId: "",         // למשל "my-workshop"
  storageBucket: "",     // למשל "my-workshop.firebasestorage.app"
  messagingSenderId: "", // מספר
  appId: "",             // למשל "1:1234567890:web:abc123"
};

// סיסמת הסדנה המשותפת - כל משתתף/ת מקליד/ה אותה כדי להיכנס (שער כניסה, לא אבטחה חזקה).
// במצב "firebase" חובה לקבוע סיסמה של 6 תווים לפחות (דרישה של Firebase). כל עוד היא ריקה,
// אף משתתף/ת לא יוכל/תוכל להיכנס. במצב "mock" לא נדרשת סיסמה.
// שימו לב: הסיסמה מופיעה בקוד הציבורי ובשקף הפתיחה - לא להשתמש בסיסמה שמשמשת למשהו אחר.
export const WORKSHOP_PASSWORD = ""; // למשל "Workshop2027"

// אימיילים של מנחים (בעלי הסדנה). מנחה נכנס/ת עם Google בלבד (״כניסת מנחה עם Google״),
// והאימייל חייב להיות מאומת - הסיסמה המשותפת לא מקנה הרשאת מנחה.
// חשוב: הרשימה הזו חייבת להיות זהה לרשימה שב-firestore.rules (שם היא נאכפת), באותיות קטנות.
// מנחים נוספים אפשר להוסיף אחר כך מתוך לוח הניהול, בלי לגעת בקוד.
export const ADMIN_EMAILS = [
  "your-email@example.com",
];
