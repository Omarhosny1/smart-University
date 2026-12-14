export type AssistantRole = "student" | "doctor" | "admin";
export type ChatRole = "user" | "assistant";
export type ChatMessage = { id: string; role: ChatRole; text: string };

let idCounter = 0;
export function makeId() {
  idCounter += 1;
  return `msg-${idCounter}`;
}

export function answerFor(role: AssistantRole, question: string, t: (k: string) => string, locale: string): string {
  const q = question.toLowerCase();
  const isAr = locale === "ar";
  const say = (en: string, ar: string) => (isAr ? ar : en);

  const common = (en: string, ar: string) => say(en, ar);

  if (/(hello|hi|hey|مرحبا|اهلا|السلام)/.test(q)) {
    return common(
      `Hi. I can help you navigate the ${t(role === "student" ? "role.studentPortal" : role === "doctor" ? "role.facultyPortal" : "role.adminConsole").toLowerCase()} and answer common questions about schedules, results, attendance, and tasks.`,
      `مرحباً. يمكنني مساعدتك في التنقل داخل ${t(role === "student" ? "role.studentPortal" : role === "doctor" ? "role.facultyPortal" : "role.adminConsole")} والإجابة عن الأسئلة الشائعة حول الجداول والنتائج والحضور والمهام.`
    );
  }
  if (/(dark|light|theme|مظهر|داكن|فاتح|الوضع)/.test(q)) {
    return common(
      "Use the sun/moon button in the top bar to switch appearance. Your choice is saved on this device.",
      "استخدم زر الشمس/القمر في الشريط العلوي لتغيير المظهر. يتم حفظ اختيارك على هذا الجهاز."
    );
  }
  if (/(language|arabic|english|لغة|عربي|انجليزي)/.test(q)) {
    return common(
      "Use the language button in the top bar to switch between English and Arabic. The layout direction updates automatically.",
      "استخدم زر اللغة في الشريط العلوي للتبديل بين العربية والإنجليزية. يتغير اتجاه الواجهة تلقائياً."
    );
  }

  if (role === "student") {
    if (/(gpa|grade|result|معدل|درجة|نتيج)/.test(q)) return common("Open Academic Results or GPA Details from the sidebar to see grades, term GPA, and cumulative progress.", "افتح النتائج الأكاديمية أو تفاصيل المعدل من القائمة الجانبية للاطلاع على الدرجات والمعدل الفصلي والتراكمي.");
    if (/(schedule|class|lecture|timetable|جدول|محاض)/.test(q)) return common("Your Weekly Schedule shows lectures, sections, and labs by day. Exam and midterm schedules are listed separately.", "يعرض الجدول الأسبوعي المحاضرات والسكاشن والمعامل حسب اليوم. جداول الاختبارات والمنتصف منفصلة.");
    if (/(attendance|absence|حضور|غياب)/.test(q)) return common("The Attendance page shows your rate per course and recent records. Keep each course above the required threshold.", "تعرض صفحة الحضور نسبتك لكل مقرر والسجلات الأخيرة. حافظ على كل مقرر فوق الحد المطلوب.");
    if (/(book|library|كتاب|مكتب)/.test(q)) return common("Use Books Library to search course books and references, then preview or download available files.", "استخدم مكتبة الكتب للبحث عن كتب المقرر والمراجع ثم المعاينة أو التنزيل للملفات المتاحة.");
    if (/(assignment|video|submit|تكليف|فيديو|تسليم)/.test(q)) return common("Video Submissions lists what is due, submitted, and graded. Open an item to upload or replace your file before the deadline.", "تعرض صفحة تسليم الفيديو ما هو مطلوب أو المُسلّم أو المُقيّم. افتح العنصر لرفع الملف أو استبداله قبل الموعد.");
    return common("I can help with results, GPA, schedules, attendance, library, and submissions. Try asking about one of those.", "يمكنني المساعدة في النتائج والمعدل والجداول والحضور والمكتبة والتسليمات. اسأل عن أحدها.");
  }

  if (role === "doctor") {
    if (/(attendance|qr|حضور|رمز)/.test(q)) return common("Use Attendance Management to review sessions, or QR Attendance to start a live check-in code for students.", "استخدم إدارة الحضور لمراجعة الجلسات أو حضور QR لبدء رمز تسجيل حضور مباشر.");
    if (/(exam|question|builder|اختبار|سؤال)/.test(q)) return common("The Exam Builder lets you create questions, set points and duration, then save a draft or publish when ready.", "يتيح لك منشئ الاختبارات إنشاء الأسئلة وتحديد الدرجات والمدة ثم حفظ مسودة أو النشر عند الجاهزية.");
    if (/(grade|result|درج|نتيج)/.test(q)) return common("Exam Results shows score distribution and per-student performance so you can review outcomes quickly.", "تعرض نتائج الاختبارات توزيع الدرجات وأداء كل طالب لمراجعة النتائج بسرعة.");
    if (/(lecture|material|section|محاض|سكشن|ماده)/.test(q)) return common("Manage Lectures and Manage Sections are where you upload materials and organize groups by course.", "صفحتا المحاضرات والسكاشن هما مكان رفع المواد وتنظيم المجموعات حسب المقرر.");
    if (/(video|assignment|review|فيديو|تكليف|مراجع)/.test(q)) return common("Video Assignments lets you create tasks and review student submissions with status and feedback.", "تتيح لك تكليفات الفيديو إنشاء المهام ومراجعة تسليمات الطلاب مع الحالة والملاحظات.");
    return common("I can help with courses, lectures, attendance, exams, and video assignments. What do you need?", "يمكنني المساعدة في المقررات والمحاضرات والحضور والاختبارات وتكليفات الفيديو. ماذا تحتاج؟");
  }

  if (/(user|role|permission|مستخدم|دور|صلاح)/.test(q)) return common("User Management is where you add users and manage roles and access across the platform.", "إدارة المستخدمين هي المكان لإضافة المستخدمين وإدارة الأدوار والصلاحيات عبر المنصة.");
  if (/(course|department|مقرر|قسم)/.test(q)) return common("Use Courses and Departments to manage the catalog, ownership, and academic structure.", "استخدم المقررات والأقسام لإدارة الكتالوج والملكية والهيكل الأكاديمي.");
  if (/(schedule|publish|جدول|نشر)/.test(q)) return common("Academic Schedules lets you prepare and publish schedules for each department and level.", "تتيح لك الجداول الأكاديمية إعداد ونشر الجداول لكل قسم ومستوى.");
  if (/(analytics|report|تحليل|تقرير)/.test(q)) return common("Platform Analytics summarizes enrollment, attendance, and engagement trends for decision-making.", "تلخص تحليلات المنصة اتجاهات التسجيل والحضور والتفاعل لدعم اتخاذ القرار.");
  return common("I can help with users, courses, schedules, analytics, and settings. Ask me where to find something.", "يمكنني المساعدة في المستخدمين والمقررات والجداول والتحليلات والإعدادات. اسألني أين تجد شيئاً.");
}
