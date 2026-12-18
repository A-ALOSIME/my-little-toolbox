const categories = [
  {
    "en": "AI assistants",
    "ar": "مساعدات الذكاء الاصطناعي",
    "sites": [
      {
        "name": "ChatGPT",
        "url": "https://chatgpt.com/",
        "en": "Work through a problem one hint at a time or analyze a table. Verify calculations independently.",
        "ar": "اطلب تلميحًا في كل خطوة أو حلّل جدولًا وتحقق من الحسابات بنفسك."
      },
      {
        "name": "Claude",
        "url": "https://claude.ai/",
        "en": "Compare long drafts and revise a document alongside the chat. Large inputs use your allowance faster.",
        "ar": "قارن مسودات طويلة وحرّر مستندًا بجانب المحادثة. النصوص الطويلة تستهلك حصة الاستخدام أسرع."
      },
      {
        "name": "Gemini",
        "url": "https://gemini.google.com/app",
        "en": "Ask about files in connected Google services. Access depends on account permissions.",
        "ar": "اسأل عن ملفات خدمات جوجل المرتبطة. الوصول يعتمد على صلاحيات الحساب."
      }
    ]
  },
  {
    "en": "Academic drafts",
    "ar": "المسودات الأكاديمية",
    "sites": [
      {
        "name": "Paraphraser",
        "url": "https://www.paraphraser.io/plagiarism-checker",
        "en": "Check a passage for possible text matches. A match needs review against the cited source.",
        "ar": "ابحث عن تطابقات نصية محتملة وراجع كل تطابق مع المصدر المذكور."
      },
      {
        "name": "Aithor",
        "url": "https://aithor.com/",
        "en": "Develop an essay outline. Verify every reference against the original publication.",
        "ar": "طوّر مخطط المقال وراجع كل مرجع في المنشور الأصلي."
      }
    ]
  },
  {
    "en": "Anime",
    "ar": "الأنمي",
    "sites": [
      {
        "name": "Crunchyroll",
        "url": "https://www.crunchyroll.com/",
        "en": "Stream licensed series. Check Arabic subtitles and regional availability for each title.",
        "ar": "شاهد المسلسلات المرخصة وتحقق من الترجمة العربية والتوفر في بلدك لكل عمل."
      },
      {
        "name": "trace.moe",
        "url": "https://trace.moe/",
        "en": "Identify an anime episode from a screenshot. Crops and heavy edits can confuse matching.",
        "ar": "تعرف على حلقة الأنمي من لقطة شاشة. القص والتعديل قد يقللان دقة المطابقة."
      }
    ]
  },
  {
    "en": "Before playing",
    "ar": "قبل اللعب",
    "sites": [
      {
        "name": "Before I Play",
        "url": "https://beforeiplay.com/index.php",
        "en": "Read game-specific tips before committing to upgrades. Some entries reveal mechanics.",
        "ar": "اقرأ نصائح اللعبة قبل اختيار الترقيات. بعض النصائح تكشف آليات اللعب."
      },
      {
        "name": "Can You RUN It",
        "url": "https://www.systemrequirementslab.com/cyri",
        "en": "Compare hardware with game requirements. Automatic detection can require a download and does not predict exact FPS.",
        "ar": "قارن جهازك بمتطلبات اللعبة. قد يتطلب الفحص تنزيل أداة ولا يتنبأ بعدد الإطارات بدقة."
      }
    ]
  },
  {
    "en": "Car troubleshooting",
    "ar": "مشاكل السيارات",
    "sites": [
      {
        "name": "StartMyCar",
        "url": "https://www.startmycar.com/",
        "en": "Look up dashboard symbols and fuse diagrams by model and year. Confirm against the owner’s manual.",
        "ar": "ابحث عن رموز الطبلون ومخططات الفيوزات حسب الطراز والسنة وراجع دليل المالك."
      }
    ]
  },
  {
    "en": "Career skills",
    "ar": "المهارات المهنية",
    "sites": [
      {
        "name": "Udacity",
        "url": "https://www.udacity.com/",
        "en": "Choose a technical program built around projects. Compare fees with the time you can commit.",
        "ar": "اختر برنامجًا تقنيًا قائمًا على مشاريع وقارن الرسوم بالوقت المتاح لك."
      },
      {
        "name": "Alison",
        "url": "https://alison.com/",
        "en": "Study a workplace skill for free. A printed or digital certificate can cost extra.",
        "ar": "ادرس مهارة مهنية مجانًا. قد تدفع للحصول على شهادة رقمية أو مطبوعة."
      },
      {
        "name": "HubSpot Academy",
        "url": "https://academy.hubspot.com/",
        "en": "Learn marketing, sales and CRM through short lessons. Some exercises use HubSpot products.",
        "ar": "تعلم التسويق والمبيعات وإدارة العملاء بدروس قصيرة. بعض التمارين تستخدم منتجات هب سبوت."
      }
    ]
  },
  {
    "en": "Coding games",
    "ar": "ألعاب البرمجة",
    "sites": [
      {
        "name": "CodinGame",
        "url": "https://www.codingame.com/start/",
        "en": "Solve puzzles with code in your preferred language. Some challenges assume prior knowledge.",
        "ar": "حل ألغازًا بلغتك البرمجية المفضلة. بعض التحديات تتطلب معرفة سابقة."
      },
      {
        "name": "CodeCombat",
        "url": "https://codecombat.com/",
        "en": "Learn syntax by giving a character commands. Check which levels are free.",
        "ar": "تعلّم قواعد البرمجة بتوجيه شخصية بأوامر وتحقق من المستويات المجانية."
      }
    ]
  },
  {
    "en": "Computer science",
    "ar": "علوم الحاسب",
    "sites": [
      {
        "name": "Teach Yourself CS",
        "url": "https://teachyourselfcs.com/",
        "en": "Choose a subject like operating systems and follow a short list of books and lectures.",
        "ar": "اختر مادة مثل أنظمة التشغيل واتبع قائمة مختصرة من الكتب والمحاضرات."
      },
      {
        "name": "OSSU",
        "url": "https://github.com/ossu/computer-science",
        "en": "Follow a full sequence of courses with prerequisites if you want a long-term study plan.",
        "ar": "اتبع منهجًا متسلسلًا من المقررات بمتطلباتها السابقة إذا أردت خطة طويلة المدى."
      }
    ]
  },
  {
    "en": "Computing fundamentals",
    "ar": "أساسيات الحوسبة",
    "sites": [
      {
        "name": "How Computers Use Numbers",
        "url": "https://mabi.land/numbers/",
        "en": "Explore how computers represent numbers with interactive examples.",
        "ar": "استكشف تمثيل الأرقام داخل الحاسب بأمثلة تفاعلية."
      },
      {
        "name": "Beej’s Guide",
        "url": "https://beej.us/guide/bgnet0/html/split/index.html",
        "en": "Follow a chapter-by-chapter introduction to computer networking.",
        "ar": "ادرس مقدمة في شبكات الحاسب بترتيب الفصول."
      },
      {
        "name": "Learn to Homelab",
        "url": "https://learntohomelab.com/docs/intro",
        "en": "Plan a home lab and explore self-hosted services. Hardware requirements vary.",
        "ar": "خطط لمختبر منزلي واستكشف استضافة الخدمات. تختلف متطلبات الأجهزة."
      }
    ]
  },
  {
    "en": "Cooking",
    "ar": "الطبخ",
    "sites": [
      {
        "name": "SuperCook",
        "url": "https://www.supercook.com/",
        "en": "Enter ingredients you already have to find recipes. Update the pantry when you run out of something.",
        "ar": "أدخل المكونات الموجودة عندك لتجد وصفات مناسبة وحدّث القائمة عند نفاد مكوّن."
      },
      {
        "name": "Eat This Much",
        "url": "https://www.eatthismuch.com/",
        "en": "Plan meals around preferences, budget and calorie targets. Check portions against the ingredients you use.",
        "ar": "خطط للوجبات حسب تفضيلاتك وميزانيتك والسعرات المستهدفة. راجع الحصص حسب مكوناتك."
      }
    ]
  },
  {
    "en": "Course libraries",
    "ar": "منصات الدورات",
    "sites": [
      {
        "name": "Coursera",
        "url": "https://www.coursera.org/courses",
        "en": "Follow university or industry course sequences. Check which assessments and certificates require payment.",
        "ar": "اتبع مسارات جامعية أو مهنية وتحقق من الاختبارات والشهادات المدفوعة."
      },
      {
        "name": "edX",
        "url": "https://www.edx.org/",
        "en": "Compare university syllabi and audit eligible courses. Free access can expire.",
        "ar": "قارن مناهج الجامعات وادرس المقررات المتاحة مجانًا. قد ينتهي الوصول المجاني."
      },
      {
        "name": "Udemy",
        "url": "https://www.udemy.com/",
        "en": "Choose a single hands-on course by instructor. Preview lessons and check the last update.",
        "ar": "اختر دورة عملية لمعلم محدد وشاهد المعاينة وتاريخ آخر تحديث."
      }
    ]
  },
  {
    "en": "Cutouts & cleanup",
    "ar": "إزالة الخلفيات والعناصر",
    "sites": [
      {
        "name": "Canva Background Remover",
        "url": "https://www.canva.com/features/background-remover/",
        "en": "The former remove.bg now opens Canva. Cut out a subject inside your design and check plan limits before exporting.",
        "ar": "تفتح خدمة remove.bg السابقة في كانفا. اعزل العنصر داخل تصميمك وتحقق من حدود الخطة قبل التصدير."
      },
      {
        "name": "Adobe Express",
        "url": "https://www.adobe.com/express/feature/image/remove-background",
        "en": "Download a transparent PNG or continue into an Express layout. Check hair and fine edges.",
        "ar": "نزّل صورة PNG شفافة أو أكمل التصميم في Express. راجع الشعر والحواف الدقيقة."
      },
      {
        "name": "Cleanup.pictures",
        "url": "https://cleanup.pictures/",
        "en": "Brush over a distracting object while keeping the background. Repeated patterns can look uneven.",
        "ar": "حدّد العنصر المزعج لإزالته مع إبقاء الخلفية. قد تتشوّه النقوش المتكررة."
      }
    ]
  },
  {
    "en": "Design assets",
    "ar": "عناصر التصميم",
    "sites": [
      {
        "name": "CleanPNG",
        "url": "https://www.cleanpng.com/",
        "en": "Find transparent objects to layer over a design. Check usage rights for each asset.",
        "ar": "ابحث عن عناصر شفافة لإضافتها للتصميم وراجع حقوق كل عنصر."
      },
      {
        "name": "LogoWik",
        "url": "https://logowik.com/",
        "en": "Look up vector logos. Download access does not grant trademark permission.",
        "ar": "ابحث عن الشعارات المتجهة. التحميل لا يمنحك حق استخدام العلامة التجارية."
      }
    ]
  },
  {
    "en": "Desktop customization",
    "ar": "تخصيص سطح المكتب",
    "sites": [
      {
        "name": "Spicetify",
        "url": "https://spicetify.app/",
        "en": "Browse themes and extensions for Spotify desktop. App updates can break customizations.",
        "ar": "استكشف سمات وإضافات سبوتيفاي للكمبيوتر. قد تتعطل التعديلات مع التحديثات."
      },
      {
        "name": "Hanabi",
        "url": "https://github.com/jeffshee/gnome-ext-hanabi",
        "en": "Use video wallpaper on GNOME. Check desktop version compatibility.",
        "ar": "شغّل خلفية فيديو على جنوم وتحقق من توافق الإصدار."
      },
      {
        "name": "Waypaper",
        "url": "https://github.com/anufrievroman/waypaper",
        "en": "Switch wallpapers on Linux using a compatible wallpaper backend.",
        "ar": "بدّل الخلفيات في لينكس باستخدام أداة خلفية متوافقة."
      }
    ]
  },
  {
    "en": "Developer tools",
    "ar": "أدوات المطورين",
    "sites": [
      {
        "name": "IT-Tools",
        "url": "https://it-tools.tech/",
        "en": "Format JSON, convert data and generate identifiers in one tab. Use sample inputs for sensitive work.",
        "ar": "نسّق JSON وحوّل البيانات وأنشئ المعرّفات في تبويب واحد. استخدم أمثلة بدل البيانات الحساسة."
      },
      {
        "name": "explainshell",
        "url": "https://explainshell.com/",
        "en": "Break a shell command into options and read their manual entries. Coverage varies by command.",
        "ar": "فكّك أمر الطرفية واقرأ شرح خياراته من الدليل. تختلف التغطية حسب الأمر."
      }
    ]
  },
  {
    "en": "File scanning",
    "ar": "فحص الملفات",
    "sites": [
      {
        "name": "VirusTotal",
        "url": "https://www.virustotal.com/",
        "en": "Look up a file hash across scanning engines. Avoid uploading private files and investigate isolated detections.",
        "ar": "ابحث ببصمة الملف عبر عدة محركات. تجنب رفع ملفات خاصة وتحقق من التحذيرات المنفردة."
      },
      {
        "name": "Jotti",
        "url": "https://virusscan.jotti.org/",
        "en": "Scan several public files with multiple engines. Uploaded samples may be shared with antivirus vendors.",
        "ar": "افحص عدة ملفات عامة بمحركات مختلفة. قد تُشارك العينات مع شركات مكافحة الفيروسات."
      },
      {
        "name": "Kaspersky OpenTIP",
        "url": "https://opentip.kaspersky.com/",
        "en": "Look up a file hash or domain for a second opinion from one vendor. Avoid private uploads.",
        "ar": "ابحث ببصمة ملف أو نطاق للحصول على رأي شركة واحدة. تجنب رفع الملفات الخاصة."
      }
    ]
  },
  {
    "en": "File utilities",
    "ar": "أدوات الملفات",
    "sites": [
      {
        "name": "Online-Convert",
        "url": "https://www.online-convert.com/",
        "en": "Convert audio, video or documents to a chosen format. Large files take time to upload.",
        "ar": "حوّل الصوت والفيديو والمستندات لصيغة محددة. رفع الملفات الكبيرة يستغرق وقتًا."
      },
      {
        "name": "PrintFriendly",
        "url": "https://www.printfriendly.com/",
        "en": "Remove navigation and unwanted sections before printing a web article. Check the preview for missing images.",
        "ar": "احذف القوائم والأجزاء الزائدة قبل طباعة المقال وراجع ظهور الصور في المعاينة."
      },
      {
        "name": "SendTransfer",
        "url": "https://www.sendtransfer.com/",
        "en": "Send a large file by link when email attachments are too small. Check expiry before sharing.",
        "ar": "أرسل الملفات الكبيرة برابط إذا تجاوزت حد البريد وتأكد من مدة صلاحية الرابط."
      }
    ]
  },
  {
    "en": "Focus sounds",
    "ar": "أصوات التركيز",
    "sites": [
      {
        "name": "myNoise",
        "url": "https://mynoise.net/",
        "en": "Mix rain and ambient sounds for focus. Adjust individual frequencies if a sound distracts you.",
        "ar": "امزج المطر والأصوات المحيطة للتركيز وعدّل الترددات التي تشتتك."
      },
      {
        "name": "Noisli",
        "url": "https://www.noisli.com/",
        "en": "Mix ambient sounds with a work timer. The free plan limits listening time.",
        "ar": "امزج الأصوات المحيطة مع مؤقت للعمل. مدة الاستماع محدودة في الخطة المجانية."
      }
    ]
  },
  {
    "en": "Fonts & illustrations",
    "ar": "الخطوط والرسوم",
    "sites": [
      {
        "name": "Google Fonts",
        "url": "https://fonts.google.com/",
        "en": "Preview your own Arabic text and compare weights before downloading a font.",
        "ar": "جرّب نصك العربي وقارن سماكات الخط قبل تنزيله."
      },
      {
        "name": "Storyset",
        "url": "https://storyset.com/",
        "en": "Customize illustration colors and layers. Free use requires credit to Storyset.",
        "ar": "خصّص ألوان الرسوم وطبقاتها. الاستخدام المجاني يتطلب نسب العمل إلى Storyset."
      },
      {
        "name": "Uiverse",
        "url": "https://uiverse.io/elements",
        "en": "Preview buttons and loaders and copy their code. Test keyboard navigation and contrast in your layout.",
        "ar": "عاين الأزرار ومؤشرات التحميل وانسخ الكود ثم اختبر التباين والتنقل بلوحة المفاتيح."
      }
    ]
  },
  {
    "en": "Game keys & gift cards",
    "ar": "مفاتيح الألعاب وبطاقات الشحن",
    "sites": [
      {
        "name": "G2A",
        "url": "https://www.g2a.com/",
        "en": "Compare offers from different sellers. Check seller history, activation region and whether the offer is for a key or an account.",
        "ar": "قارن عروض البائعين وراجع سجل البائع ومنطقة التفعيل وهل العرض مفتاح أم حساب."
      },
      {
        "name": "LikeCard",
        "url": "https://en-saudi.like4card.com/",
        "en": "Look for prepaid store credit. Match the card region to the account before checkout.",
        "ar": "ابحث عن بطاقات المتاجر مسبقة الدفع وطابق منطقة البطاقة مع الحساب قبل الشراء."
      }
    ]
  },
  {
    "en": "General knowledge",
    "ar": "المعرفة العامة",
    "sites": [
      {
        "name": "HowStuffWorks",
        "url": "https://www.howstuffworks.com/",
        "en": "Read an illustrated explanation of how an everyday device or process works.",
        "ar": "اقرأ شرحًا مصوّرًا لكيفية عمل جهاز أو عملية يومية."
      },
      {
        "name": "Open Culture",
        "url": "https://www.openculture.com/",
        "en": "Find curated lectures, films and audiobooks. Availability depends on the external host.",
        "ar": "اكتشف محاضرات وأفلامًا وكتبًا صوتية مختارة. التوفر يعتمد على الموقع المستضيف."
      }
    ]
  },
  {
    "en": "Graphics",
    "ar": "التصميم",
    "sites": [
      {
        "name": "Canva",
        "url": "https://www.canva.com/",
        "en": "Start with a template for a presentation or social post. Check for paid elements before finishing.",
        "ar": "ابدأ بقالب لعرض تقديمي أو منشور، وتحقق من العناصر المدفوعة قبل إكمال التصميم."
      },
      {
        "name": "TinyPNG",
        "url": "https://tinypng.com/",
        "en": "Compress finished images for a website. Keep the originals for later edits.",
        "ar": "اضغط الصور النهائية للموقع واحتفظ بالنسخ الأصلية للتعديل لاحقًا."
      }
    ]
  },
  {
    "en": "Home workouts",
    "ar": "التمارين المنزلية",
    "sites": [
      {
        "name": "DAREBEE",
        "url": "https://darebee.com/",
        "en": "Choose an illustrated routine by equipment and difficulty if you prefer printable instructions to videos.",
        "ar": "اختر تمرينًا مصوّرًا حسب الأدوات والصعوبة إذا كنت تفضل التعليمات المطبوعة على الفيديو."
      }
    ]
  },
  {
    "en": "Interactive coding",
    "ar": "التدريب البرمجي",
    "sites": [
      {
        "name": "Codecademy",
        "url": "https://www.codecademy.com/learn",
        "en": "Write code beside each lesson and get feedback. Some projects and quizzes are paid.",
        "ar": "اكتب الكود بجانب الدرس واحصل على تقييم. بعض المشاريع والاختبارات مدفوعة."
      },
      {
        "name": "Sololearn",
        "url": "https://www.sololearn.com/",
        "en": "Practice short coding challenges on a phone. Build larger projects in a separate editor.",
        "ar": "حل تحديات قصيرة على الهاتف ونفّذ المشاريع الأكبر في محرر مستقل."
      },
      {
        "name": "GeeksforGeeks",
        "url": "https://www.geeksforgeeks.org/",
        "en": "Look up data structures with examples in several languages. Cross-check edge cases.",
        "ar": "راجع هياكل البيانات بأمثلة بلغات متعددة واختبر الحالات الخاصة."
      }
    ]
  },
  {
    "en": "International shopping",
    "ar": "التسوق الدولي",
    "sites": [
      {
        "name": "AliExpress",
        "url": "https://www.aliexpress.com/",
        "en": "Find small components by dimensions. Review the chosen variant and customer photos.",
        "ar": "ابحث عن القطع الصغيرة بالأبعاد وتأكد من الخيار المحدد وصور المشترين."
      },
      {
        "name": "Trendyol",
        "url": "https://www.trendyol.com/en",
        "en": "Compare clothing across brands. Check each seller’s sizing chart before ordering.",
        "ar": "قارن الملابس بين الماركات وراجع جدول المقاسات لكل بائع."
      }
    ]
  },
  {
    "en": "Internet testing",
    "ar": "اختبار الإنترنت",
    "sites": [
      {
        "name": "FAST.com",
        "url": "https://fast.com/",
        "en": "Start here for a quick download check. Open Show more info to see upload speed and latency under load.",
        "ar": "ابدأ بقياس التنزيل السريع، ثم افتح المزيد من المعلومات لعرض الرفع وزمن الاستجابة تحت الضغط."
      },
      {
        "name": "Cloudflare Speed Test",
        "url": "https://speed.cloudflare.com/",
        "en": "If calls still break up, check jitter and packet loss alongside speed.",
        "ar": "إذا استمر تقطّع المكالمات، افحص تذبذب زمن الاستجابة وفقد الحزم مع السرعة."
      },
      {
        "name": "Speedtest by Ookla",
        "url": "https://www.speedtest.net/",
        "en": "Choose a specific server and repeat the test. A nearby server can give better results than a distant service.",
        "ar": "اختر خادمًا محددًا وكرر القياس. قد تكون نتيجة الخادم القريب أفضل من الخدمة البعيدة."
      }
    ]
  },
  {
    "en": "Languages & typing",
    "ar": "اللغات والطباعة",
    "sites": [
      {
        "name": "Duolingo",
        "url": "https://www.duolingo.com/welcome",
        "en": "Build a daily language habit with short drills. Add conversation practice separately.",
        "ar": "كوّن عادة يومية بتمارين لغوية قصيرة وخصص وقتًا للمحادثة أيضًا."
      },
      {
        "name": "Typing.com",
        "url": "https://www.typing.com/student/lessons",
        "en": "Practice touch typing and track errors by key. Choose lessons for your keyboard layout.",
        "ar": "تدرّب على الطباعة باللمس وتابع أخطاء كل مفتاح واختر دروسًا تناسب لوحة مفاتيحك."
      },
      {
        "name": "Urban Dictionary",
        "url": "https://www.urbandictionary.com/",
        "en": "Look up informal English slang. Entries are user submissions and may be offensive or inaccurate.",
        "ar": "افهم العامية الإنجليزية. التعريفات يكتبها المستخدمون وقد تكون مسيئة أو غير دقيقة."
      }
    ]
  },
  {
    "en": "Layouts & motion",
    "ar": "القوالب والحركة",
    "sites": [
      {
        "name": "Polotno Studio",
        "url": "https://polotno.com/studio",
        "en": "Arrange text and graphics on a blank canvas when you want control over placement.",
        "ar": "رتّب النصوص والرسومات على لوحة فارغة للتحكم في مواضع العناصر."
      },
      {
        "name": "FotoJet",
        "url": "https://www.fotojet.com/",
        "en": "Build a photo card or a quick collage from a preset layout.",
        "ar": "صمّم بطاقة صور أو مجموعة صور باستخدام تخطيط جاهز."
      },
      {
        "name": "Creavite",
        "url": "https://auto.creavite.co/",
        "en": "Make an animated profile banner from a template. Customization depends on the chosen design.",
        "ar": "أنشئ غلافًا متحركًا لملفك بقالب جاهز. خيارات التعديل تعتمد على القالب."
      }
    ]
  },
  {
    "en": "Learning to code",
    "ar": "تعلم البرمجة",
    "sites": [
      {
        "name": "Satr",
        "url": "https://satr.tuwaiq.edu.sa/",
        "en": "Start here for programming lessons in Arabic from Tuwaiq Academy.",
        "ar": "ابدأ هنا لدراسة البرمجة باللغة العربية مع أكاديمية طويق."
      },
      {
        "name": "freeCodeCamp",
        "url": "https://www.freecodecamp.org/learn",
        "en": "Practice in the browser with guided exercises. Rebuild a project without hints to check your understanding.",
        "ar": "تدرّب في المتصفح بتمارين موجهة ثم أعد بناء مشروع دون تلميحات لاختبار فهمك."
      },
      {
        "name": "roadmap.sh",
        "url": "https://roadmap.sh/",
        "en": "See which topics a role involves. Pick the next gap in your skills instead of tackling the whole map.",
        "ar": "استعرض مهارات التخصص واختر ما ينقصك الآن بدل محاولة إكمال الخريطة دفعة واحدة."
      }
    ]
  },
  {
    "en": "Live radio",
    "ar": "الإذاعة المباشرة",
    "sites": [
      {
        "name": "Radio Garden",
        "url": "https://radio.garden/",
        "en": "Explore live radio by city on a globe. Try a different station if a stream is unavailable.",
        "ar": "تصفح محطات الراديو المباشرة حسب المدينة على الكرة الأرضية. جرّب محطة أخرى إذا تعذر البث."
      },
      {
        "name": "Broadcastify",
        "url": "https://www.broadcastify.com/",
        "en": "Browse radio scanner feeds by area. Coverage depends on local contributors.",
        "ar": "تصفح البث اللاسلكي حسب المنطقة. التغطية تعتمد على المساهمين المحليين."
      }
    ]
  },
  {
    "en": "Manga",
    "ar": "المانغا",
    "sites": [
      {
        "name": "MANGA Plus",
        "url": "https://mangaplus.shueisha.co.jp/",
        "en": "Read new chapters directly from Shueisha. Access to older chapters varies by series.",
        "ar": "اقرأ الفصول الجديدة من الناشر مباشرة. يختلف توفر الفصول القديمة حسب السلسلة."
      }
    ]
  },
  {
    "en": "Math",
    "ar": "الرياضيات",
    "sites": [
      {
        "name": "Khan Academy",
        "url": "https://www.khanacademy.org/",
        "en": "Learn a topic through lessons and practice questions before moving on.",
        "ar": "افهم الموضوع بالدروس والأسئلة التدريبية قبل الانتقال إلى الدرس التالي."
      },
      {
        "name": "WolframAlpha",
        "url": "https://www.wolframalpha.com/",
        "en": "Check an equation or plot a function. Some step-by-step explanations require a paid plan.",
        "ar": "تحقق من معادلة أو ارسم دالة. بعض الحلول التفصيلية تتطلب اشتراكًا."
      }
    ]
  },
  {
    "en": "Math solvers",
    "ar": "حل المعادلات",
    "sites": [
      {
        "name": "Mathway",
        "url": "https://www.mathway.com/Algebra",
        "en": "Select the problem type and enter the expression. Detailed steps can require Premium.",
        "ar": "اختر نوع المسألة وأدخل التعبير. قد تتطلب الخطوات التفصيلية اشتراكًا."
      },
      {
        "name": "Cymath",
        "url": "https://www.cymath.com/",
        "en": "Follow algebra steps and try similar practice problems. Coverage is narrower than WolframAlpha.",
        "ar": "تابع خطوات الجبر وجرّب مسائل مشابهة. نطاق المواضيع أضيق من ولفرام."
      }
    ]
  },
  {
    "en": "Monitors & mice",
    "ar": "الشاشات والفأرات",
    "sites": [
      {
        "name": "DisplaySpecifications",
        "url": "https://www.displayspecifications.com/",
        "en": "Check panel type, ports and dimensions by model number. Use RTINGS for measured performance.",
        "ar": "تحقق من نوع اللوحة والمنافذ والأبعاد برقم الطراز وارجع إلى RTINGS للأداء المقاس."
      },
      {
        "name": "RTINGS",
        "url": "https://www.rtings.com/",
        "en": "Compare measured response times and text clarity. Read the individual tests that matter to you before using the overall score.",
        "ar": "قارن زمن الاستجابة ووضوح النصوص. راجع قياسات استخدامك قبل الاعتماد على التقييم العام."
      },
      {
        "name": "EloShapes",
        "url": "https://www.eloshapes.com/",
        "en": "Overlay a new mouse on one you own to compare the hump and width. Outlines alone cannot tell you how the grip feels.",
        "ar": "طابق شكل الفأرة الجديدة مع فأرتك لتقارن الارتفاع والعرض. يبقى إحساس القبضة بحاجة للتجربة."
      }
    ]
  },
  {
    "en": "Music production",
    "ar": "إنتاج الموسيقى",
    "sites": [
      {
        "name": "Soundation",
        "url": "https://soundation.com/",
        "en": "Arrange loops and record tracks with collaborators in a browser project.",
        "ar": "رتّب المقاطع وسجّل المسارات مع الآخرين في مشروع داخل المتصفح."
      }
    ]
  },
  {
    "en": "Open university courses",
    "ar": "مقررات جامعية مفتوحة",
    "sites": [
      {
        "name": "OpenLearn",
        "url": "https://www.open.edu/openlearn/",
        "en": "Pick a free Open University course by level and estimated hours.",
        "ar": "اختر مقررًا مجانيًا من الجامعة المفتوحة حسب المستوى والمدة."
      },
      {
        "name": "Carnegie Mellon OLI",
        "url": "https://oli.cmu.edu/independent-learner-courses/",
        "en": "Practice with embedded questions and feedback. Check each self-study course fee.",
        "ar": "تدرب بأسئلة مدمجة وتغذية راجعة. راجع رسوم الدراسة الذاتية لكل مقرر."
      },
      {
        "name": "Stanford Online",
        "url": "https://online.stanford.edu/free-courses",
        "en": "Browse Stanford’s free catalog. Some courses open on a partner platform.",
        "ar": "تصفح مقررات ستانفورد المجانية. بعضها يفتح في منصة شريكة."
      }
    ]
  },
  {
    "en": "PC benchmarks",
    "ar": "اختبارات أداء الكمبيوتر",
    "sites": [
      {
        "name": "Geekbench Browser",
        "url": "https://browser.geekbench.com/processor-benchmarks",
        "en": "Compare single-core and multi-core scores separately. Results depend on cooling and test version.",
        "ar": "قارن أداء النواة الواحدة والأنوية المتعددة بشكل منفصل. تتأثر النتائج بالتبريد وإصدار الاختبار."
      },
      {
        "name": "WSGF",
        "url": "https://www.wsgf.org/",
        "en": "Check how games handle ultrawide screens and unusual aspect ratios. Reports may predate game updates.",
        "ar": "تحقق من دعم الألعاب للشاشات العريضة ونسب العرض المختلفة. قد تسبق التقارير آخر تحديث."
      }
    ]
  },
  {
    "en": "PC building & repair",
    "ar": "تجميع الكمبيوتر وإصلاحه",
    "sites": [
      {
        "name": "PCPartPicker",
        "url": "https://pcpartpicker.com/list/",
        "en": "Check a parts list for compatibility. Verify cooler clearance with the case maker and compare Saudi prices separately.",
        "ar": "افحص توافق القطع، ثم تأكد من مساحة المبرد لدى مصنّع الصندوق وقارن الأسعار السعودية محليًا."
      },
      {
        "name": "iFixit",
        "url": "https://www.ifixit.com/",
        "en": "Find a model-specific repair guide with photos and tools before opening a laptop or phone.",
        "ar": "ابحث برقم الموديل عن صور خطوات الإصلاح والأدوات المطلوبة قبل فتح اللابتوب أو الجوال."
      }
    ]
  },
  {
    "en": "PC games",
    "ar": "ألعاب الكمبيوتر",
    "sites": [
      {
        "name": "IsThereAnyDeal",
        "url": "https://isthereanydeal.com/",
        "en": "Set a price alert across stores. Check the activation region and launcher before buying.",
        "ar": "اضبط تنبيه سعر عبر المتاجر وتحقق من منطقة التفعيل والمشغّل قبل الشراء."
      },
      {
        "name": "SteamDB",
        "url": "https://steamdb.info/",
        "en": "Check a Steam game’s regional price history and player counts before a sale.",
        "ar": "راجع سجل أسعار اللعبة حسب المنطقة وعدد اللاعبين على ستيم قبل التخفيضات."
      },
      {
        "name": "HowLongToBeat",
        "url": "https://howlongtobeat.com/",
        "en": "Compare main-story and completionist times when deciding what fits your weekend. Estimates come from players.",
        "ar": "قارن مدة القصة بمدة الإكمال الكامل لاختيار لعبة تناسب الإجازة. الأوقات تقديرات اللاعبين."
      }
    ]
  },
  {
    "en": "PC stores",
    "ar": "متاجر الحاسب",
    "sites": [
      {
        "name": "Infiniarc",
        "url": "https://www.infiniarc.com/en",
        "en": "Compare prebuilt PCs. Check the exact motherboard and power supply in each configuration.",
        "ar": "قارن التجميعات الجاهزة وراجع طراز اللوحة ومزود الطاقة في كل تجميعة."
      },
      {
        "name": "Golden Tech",
        "url": "https://goldentech.com.sa/ar/",
        "en": "Price individual parts locally before deciding whether to import them.",
        "ar": "قارن أسعار القطع محليًا قبل قرار الاستيراد."
      },
      {
        "name": "Newegg",
        "url": "https://www.newegg.com/global/sa-en/",
        "en": "Compare component variants and filters. Check shipping and warranty coverage for Saudi Arabia.",
        "ar": "قارن إصدارات القطع بالفلاتر وتحقق من الشحن والضمان للسعودية."
      }
    ]
  },
  {
    "en": "PDF tools",
    "ar": "أدوات PDF",
    "sites": [
      {
        "name": "PDF24 Tools",
        "url": "https://tools.pdf24.org/en/",
        "en": "Merge, reorder and compress PDFs in one place. Use the offline Creator app for confidential files.",
        "ar": "ادمج ملفات PDF ورتب الصفحات واضغطها في مكان واحد. استخدم برنامج Creator دون اتصال للملفات السرية."
      },
      {
        "name": "iLovePDF",
        "url": "https://www.ilovepdf.com/",
        "en": "Chain recurring steps like merging and compressing in a workflow. Free processing limits vary by tool.",
        "ar": "اجمع الدمج والضغط في سير عمل متكرر. تختلف حدود الاستخدام المجاني حسب الأداة."
      },
      {
        "name": "Smallpdf",
        "url": "https://smallpdf.com/",
        "en": "Send a PDF for signature and track requests. Check signing limits before sending a batch.",
        "ar": "أرسل مستندًا للتوقيع وتابع الطلبات. تحقق من حدود التوقيع قبل إرسال دفعة."
      }
    ]
  },
  {
    "en": "Parcel tracking",
    "ar": "تتبع الشحنات",
    "sites": [
      {
        "name": "Aramex",
        "url": "https://www.aramex.com/",
        "en": "Track an Aramex waybill directly with the carrier.",
        "ar": "تتبّع بوليصة شحن أرامكس مباشرة لدى الناقل."
      },
      {
        "name": "SMSA Express",
        "url": "https://www.smsaexpress.com/sa",
        "en": "Look up Saudi SMSA delivery updates using your shipment number.",
        "ar": "تابع تحديثات شحنات سمسا في السعودية برقم الشحنة."
      },
      {
        "name": "DHL",
        "url": "https://www.dhl.com/sa-en/home/tracking.html",
        "en": "Check international DHL shipments and transit events.",
        "ar": "تتبّع شحنات دي إتش إل الدولية ومحطات العبور."
      }
    ]
  },
  {
    "en": "Photo editing",
    "ar": "تحرير الصور",
    "sites": [
      {
        "name": "Pixlr",
        "url": "https://pixlr.com/",
        "en": "Choose layers, masks and selections for precise edits. Expect more manual work than a Canva template.",
        "ar": "استخدم الطبقات والأقنعة والتحديد للتحرير الدقيق. يتطلب خطوات أكثر من قالب كانفا."
      },
      {
        "name": "BeFunky",
        "url": "https://www.befunky.com/",
        "en": "Arrange several pictures in a collage and adjust spacing. Some effects require an upgrade.",
        "ar": "اجمع صورًا في إطار واضبط المسافات. بعض المؤثرات مدفوعة."
      },
      {
        "name": "PicMonkey",
        "url": "https://www.picmonkey.com/",
        "en": "Retouch portraits and reuse brand assets. Check subscription requirements before exporting.",
        "ar": "نقّح الصور الشخصية وأعد استخدام عناصر الهوية. تحقق من الاشتراك قبل التصدير."
      }
    ]
  },
  {
    "en": "Power supply sizing",
    "ar": "اختيار مزود الطاقة",
    "sites": [
      {
        "name": "be quiet!",
        "url": "https://www.bequiet.com/en/psucalculator",
        "en": "Estimate power with overclocking and extra components included. Product suggestions favor the brand.",
        "ar": "قدّر الاستهلاك مع كسر السرعة والمكونات الإضافية. الترشيحات تركز على منتجات الشركة."
      },
      {
        "name": "Cooler Master",
        "url": "https://www.coolermaster.com/en-global/power-supply-calculator/",
        "en": "Enter CPU and GPU models for a second wattage estimate. Verify connector requirements separately.",
        "ar": "أدخل طرازي المعالج وكرت الشاشة لتقدير آخر للقدرة وتحقق من الموصلات المطلوبة بشكل منفصل."
      }
    ]
  },
  {
    "en": "Presentations",
    "ar": "العروض التقديمية",
    "sites": [
      {
        "name": "Adrkha PowerPoint",
        "url": "https://powerpoint.adrkha.com/",
        "en": "Download Arabic PowerPoint templates and follow tutorials for editing slides yourself.",
        "ar": "حمّل قوالب باوربوينت عربية واتبع الشروحات لتعديل الشرائح بنفسك."
      },
      {
        "name": "Gamma",
        "url": "https://gamma.app/",
        "en": "Turn an outline into a first slide deck. Review generated facts and exported formatting.",
        "ar": "حوّل المخطط الأولي إلى عرض ثم راجع المعلومات والتنسيق بعد التصدير."
      }
    ]
  },
  {
    "en": "Price & stock alerts",
    "ar": "تنبيهات الأسعار والمخزون",
    "sites": [
      {
        "name": "Keepa",
        "url": "https://keepa.com/",
        "en": "Compare Amazon price curves by seller type. Check marketplace support before tracking.",
        "ar": "قارن سجل أسعار أمازون حسب نوع البائع وتأكد من دعم المتجر الإقليمي."
      },
      {
        "name": "CamelCamelCamel",
        "url": "https://camelcamelcamel.com/",
        "en": "Paste a supported Amazon link for a simple target-price alert. Regional coverage varies.",
        "ar": "ألصق رابط أمازون مدعومًا لتنبيه عند سعر محدد. يختلف الدعم حسب الدولة."
      },
      {
        "name": "HotStock",
        "url": "https://www.hotstock.io/",
        "en": "Watch for restocks across supported retailers. The US catalog may be irrelevant to Saudi buyers.",
        "ar": "تابع عودة المنتجات للمخزون في المتاجر المدعومة. قد لا تناسب القائمة الأمريكية المتسوق السعودي."
      }
    ]
  },
  {
    "en": "Privacy",
    "ar": "الخصوصية",
    "sites": [
      {
        "name": "Terms of Service, Didn’t Read",
        "url": "https://tosdr.org/",
        "en": "Read highlights of service terms. Check the original wording for any clause you rely on.",
        "ar": "راجع أبرز بنود الخدمة ثم ارجع للنص الأصلي للتأكد من البنود المهمة."
      },
      {
        "name": "10 Minute Mail",
        "url": "https://10minutemail.com/",
        "en": "Receive a short-lived verification message. Avoid it for accounts you may need to recover.",
        "ar": "استقبل رسالة مؤقتة. تجنب استخدامه لحساب قد تحتاج لاستعادته."
      }
    ]
  },
  {
    "en": "Programming projects",
    "ar": "مشاريع برمجية",
    "sites": [
      {
        "name": "Project Based Learning",
        "url": "https://github.com/practical-tutorials/project-based-learning",
        "en": "Choose a build tutorial by programming language. Check dependency versions before starting.",
        "ar": "اختر شرح مشروع حسب لغة البرمجة وراجع إصدارات المكتبات قبل البدء."
      },
      {
        "name": "Kindling",
        "url": "https://nedbatchelder.com/text/kindling",
        "en": "Pick a small programming problem when you want to design your own solution.",
        "ar": "اختر مسألة برمجية صغيرة إذا أردت تصميم الحل بنفسك."
      },
      {
        "name": "Helsinki Python MOOC",
        "url": "https://programming-25.mooc.fi/",
        "en": "Work through Python exercises in the archived 2025 course. Check enrollment dates separately.",
        "ar": "طبّق تمارين بايثون في مقرر 2025 المؤرشف وتحقق من مواعيد التسجيل بشكل مستقل."
      }
    ]
  },
  {
    "en": "Reading",
    "ar": "القراءة",
    "sites": [
      {
        "name": "Project Gutenberg",
        "url": "https://www.gutenberg.org/",
        "en": "Download classic books in EPUB for offline reading. The collection focuses on works in the US public domain.",
        "ar": "نزّل الكتب الكلاسيكية بصيغة EPUB للقراءة دون اتصال. تركز المكتبة على الملكية العامة في أمريكا."
      },
      {
        "name": "Open Library",
        "url": "https://openlibrary.org/",
        "en": "Borrow available editions with an account. Popular titles may have a waiting list.",
        "ar": "استعر النسخ المتاحة بحسابك. قد تنتظر دورك للكتب المطلوبة."
      },
      {
        "name": "What Should I Read Next?",
        "url": "https://www.whatshouldireadnext.com/",
        "en": "Enter a favorite book to find similar titles. Use a library to get the actual book.",
        "ar": "أدخل كتابًا تحبه لتجد عناوين مشابهة، ثم ابحث عن الكتاب في مكتبة."
      }
    ]
  },
  {
    "en": "Rewriting tools",
    "ar": "أدوات إعادة الصياغة",
    "sites": [
      {
        "name": "Ahrefs",
        "url": "https://ahrefs.com/writing-tools/paraphrasing-tool",
        "en": "Try several tones for short marketing copy. Verify product claims yourself.",
        "ar": "جرّب نبرات مختلفة للنصوص التسويقية القصيرة وتحقق من تفاصيل المنتج."
      },
      {
        "name": "iLoveNote (EditPad)",
        "url": "https://www.ilovenote.net/tool/paraphrasing-tool",
        "en": "Edit a draft and paraphrase passages in a browser. Keep a separate copy of the original.",
        "ar": "حرّر المسودة وأعد صياغة فقرات في المتصفح واحتفظ بالأصل منفصلًا."
      },
      {
        "name": "Paraphrase Online",
        "url": "https://www.paraphrase-online.com/",
        "en": "Try a quick alternate wording for a short passage. Compare the result line by line.",
        "ar": "جرّب صياغة سريعة لمقطع قصير وقارن النتيجة سطرًا بسطر."
      }
    ]
  },
  {
    "en": "Saudi electronics",
    "ar": "الإلكترونيات في السعودية",
    "sites": [
      {
        "name": "Jarir",
        "url": "https://www.jarir.com/sa-en/",
        "en": "Check laptop variants and local branch availability using the exact model number.",
        "ar": "قارن إصدارات اللابتوب وتوفرها في الفروع برقم الطراز الدقيق."
      },
      {
        "name": "eXtra",
        "url": "https://www.extra.com/en-sa/",
        "en": "Compare electronics with appliances and check delivery or installation options by city.",
        "ar": "قارن الأجهزة الإلكترونية والمنزلية وراجع التوصيل والتركيب حسب المدينة."
      },
      {
        "name": "Amazon.sa",
        "url": "https://www.amazon.sa/-/en/ref=nav_logo",
        "en": "Compare offers on the same item. Check the seller and fulfillment details for each listing.",
        "ar": "قارن عروض السلعة نفسها وتحقق من البائع وجهة الشحن لكل عرض."
      }
    ]
  },
  {
    "en": "Saudi jobs & internships",
    "ar": "الوظائف والتدريب في السعودية",
    "sites": [
      {
        "name": "SaudiWork",
        "url": "https://saudiwork.ai/jobs",
        "en": "Search job listings across Saudi cities. Verify deadlines with the employer.",
        "ar": "ابحث عن وظائف في مدن المملكة وتأكد من الموعد لدى جهة العمل."
      },
      {
        "name": "Zebdah",
        "url": "https://zebdah.site/coop.html",
        "en": "Look for cooperative training openings. Match dates to your university term.",
        "ar": "ابحث عن فرص التدريب التعاوني وطابق المواعيد مع فصلك الجامعي."
      },
      {
        "name": "Madaric",
        "url": "https://madaric.site/explore",
        "en": "Explore opportunities beyond a single employer. Check each program’s eligibility rules.",
        "ar": "استكشف فرصًا لدى جهات متعددة وراجع شروط القبول لكل برنامج."
      }
    ]
  },
  {
    "en": "Saudi public services",
    "ar": "الخدمات الحكومية السعودية",
    "sites": [
      {
        "name": "GOV.SA",
        "url": "https://my.gov.sa/",
        "en": "Find the agency responsible for a service and check its requirements.",
        "ar": "ابحث عن الجهة المسؤولة عن الخدمة وتحقق من المتطلبات."
      },
      {
        "name": "Absher",
        "url": "https://www.absher.sa/",
        "en": "Access personal services such as vehicle and passport transactions. Sign-in is required.",
        "ar": "ادخل للخدمات الفردية مثل المركبات والجوازات. يلزم تسجيل الدخول."
      },
      {
        "name": "Nafath",
        "url": "https://www.iam.gov.sa/",
        "en": "Find national digital identity services. Only approve requests you initiated.",
        "ar": "ادخل لخدمات الهوية الرقمية الوطنية ووافق فقط على الطلبات التي بدأتها بنفسك."
      }
    ]
  },
  {
    "en": "Security checks",
    "ar": "فحوصات الأمان",
    "sites": [
      {
        "name": "Have I Been Pwned",
        "url": "https://haveibeenpwned.com/",
        "en": "Check whether your email appears in known breaches. A clean result only covers breaches in the database.",
        "ar": "تحقق من ظهور بريدك في التسريبات المعروفة. النتيجة تغطي التسريبات المسجلة فقط."
      }
    ]
  },
  {
    "en": "Service outages",
    "ar": "أعطال الخدمات",
    "sites": [
      {
        "name": "Downdetector",
        "url": "https://downdetector.com/",
        "en": "Look for a spike in reports before resetting your router. Reports can rise before a provider confirms an outage.",
        "ar": "راقب ارتفاع البلاغات قبل إعادة ضبط الراوتر. قد تسبق البلاغات تأكيد الشركة للعطل."
      }
    ]
  },
  {
    "en": "Short lessons",
    "ar": "دروس قصيرة",
    "sites": [
      {
        "name": "Highbrow",
        "url": "https://gohighbrow.com/",
        "en": "Try short lessons delivered by email. Check subscription terms before enrolling.",
        "ar": "جرّب دروسًا قصيرة تصلك بالبريد وراجع شروط الاشتراك قبل التسجيل."
      }
    ]
  },
  {
    "en": "Stock media",
    "ar": "صور وفيديو للتصميم",
    "sites": [
      {
        "name": "Pexels",
        "url": "https://www.pexels.com/",
        "en": "Start here if you need both stock footage and photos for a video.",
        "ar": "ابدأ هنا إذا احتجت لقطات فيديو وصورًا للمونتاج."
      },
      {
        "name": "Unsplash",
        "url": "https://unsplash.com/",
        "en": "Try this for editorial photography and wide hero images. Watch for paid results.",
        "ar": "جرّبه للصور الفوتوغرافية وأغلفة المواقع العريضة، وانتبه للنتائج المدفوعة."
      },
      {
        "name": "Pixabay",
        "url": "https://pixabay.com/",
        "en": "Find vectors, music and sound effects alongside photos. Check the license for your intended use.",
        "ar": "ابحث عن رسوم متجهة وموسيقى ومؤثرات صوتية إلى جانب الصور. راجع الترخيص للاستخدام المطلوب."
      }
    ]
  },
  {
    "en": "Streaming",
    "ar": "البث",
    "sites": [
      {
        "name": "JustWatch",
        "url": "https://www.justwatch.com/sa",
        "en": "Choose Saudi Arabia and filter by your subscriptions. Confirm availability in the streaming app before paying.",
        "ar": "اختر السعودية وحدد اشتراكاتك. تأكد من توفر الفيلم في تطبيق البث قبل الدفع."
      },
      {
        "name": "IMDb",
        "url": "https://www.imdb.com/",
        "en": "Check cast, episode order and audience ratings. Use JustWatch for local availability.",
        "ar": "راجع الممثلين وترتيب الحلقات وتقييم الجمهور. استخدم JustWatch لمعرفة التوفر محليًا."
      }
    ]
  },
  {
    "en": "Student planning",
    "ar": "التخطيط الجامعي",
    "sites": [
      {
        "name": "Trtebh",
        "url": "https://trtebh.com/",
        "en": "Try course schedules before registration. Confirm available seats in your university portal.",
        "ar": "جرّب ترتيب الشعب قبل التسجيل وتحقق من المقاعد في بوابة الجامعة."
      },
      {
        "name": "UniRate",
        "url": "https://unirate.xyz/",
        "en": "Read student impressions of instructors. Small samples may be misleading.",
        "ar": "اقرأ آراء الطلاب عن المدرسين وانتبه للتقييمات ذات العينة الصغيرة."
      },
      {
        "name": "Tuwaiq Future Talent",
        "url": "https://www.tuwaiqfuturetalent.com/",
        "en": "Check early-career programs and application windows.",
        "ar": "اطلع على برامج بداية المسار المهني وفترات التقديم."
      }
    ]
  },
  {
    "en": "Study help",
    "ar": "المساعدة الدراسية",
    "sites": [
      {
        "name": "YouLearn",
        "url": "https://app.youlearn.ai/",
        "en": "Turn lecture material into quizzes. Check unexpected answers against the lecture.",
        "ar": "حوّل المحاضرات إلى اختبارات وراجع الإجابات غير المتوقعة مع المحاضرة."
      },
      {
        "name": "Brainly",
        "url": "https://brainly.com/",
        "en": "Look up how other students approached a question. Community answers vary in quality.",
        "ar": "راجع طرق حل الطلاب الآخرين. جودة الإجابات متفاوتة."
      },
      {
        "name": "Gemini Notebook (NotebookLM)",
        "url": "https://notebook.google.com/",
        "en": "Ask questions about your selected sources and open citations to check the answers.",
        "ar": "اسأل عن مصادرك المحددة وافتح الاستشهادات للتحقق من الإجابات."
      }
    ]
  },
  {
    "en": "Tech news",
    "ar": "أخبار التقنية",
    "sites": [
      {
        "name": "VideoCardz",
        "url": "https://videocardz.com/",
        "en": "Follow GPU announcements and leaks. Distinguish rumors from manufacturer specifications.",
        "ar": "تابع إعلانات البطاقات الرسومية وتسريباتها وميّز الشائعات عن مواصفات المصنّع."
      },
      {
        "name": "Hackaday",
        "url": "https://hackaday.com/",
        "en": "Browse electronics builds with photos and project logs.",
        "ar": "تصفح مشاريع الإلكترونيات بالصور وسجلات التنفيذ."
      },
      {
        "name": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/",
        "en": "Follow Windows update issues and service incidents. Match reports to your version.",
        "ar": "تابع مشاكل تحديثات ويندوز وأعطال الخدمات وطابق التقارير مع إصدارك."
      }
    ]
  },
  {
    "en": "Travel",
    "ar": "السفر",
    "sites": [
      {
        "name": "Rome2Rio",
        "url": "https://www.rome2rio.com/",
        "en": "Compare train, bus and flight routes between cities. Confirm times and prices with the operator.",
        "ar": "قارن مسارات القطارات والحافلات والطيران بين المدن، ثم تحقق من الوقت والسعر لدى الناقل."
      },
      {
        "name": "Roadtrippers",
        "url": "https://roadtrippers.com/",
        "en": "Build a driving itinerary with stops. Check coverage and free stop limits for your route.",
        "ar": "خطط لرحلة برية بمحطات متعددة وتحقق من التغطية وعدد المحطات المجانية."
      },
      {
        "name": "Visit Saudi",
        "url": "https://a-alosime.github.io/Visit_Saudi/",
        "en": "Browse Saudi destinations for ideas before planning a route. Confirm opening times with each venue.",
        "ar": "استكشف وجهات سعودية قبل تخطيط المسار وتأكد من أوقات الدوام لدى كل وجهة."
      }
    ]
  },
  {
    "en": "Video meetings",
    "ar": "اجتماعات الفيديو",
    "sites": [
      {
        "name": "Jitsi Meet",
        "url": "https://meet.jit.si/",
        "en": "Share a browser meeting link. The public service can require the host to sign in.",
        "ar": "شارك رابط اجتماع في المتصفح. قد يحتاج المضيف لتسجيل الدخول."
      }
    ]
  },
  {
    "en": "Wallpapers",
    "ar": "خلفيات الشاشة",
    "sites": [
      {
        "name": "Wallhaven",
        "url": "https://wallhaven.cc/",
        "en": "Filter wallpapers by resolution and aspect ratio. Stick to safe search on shared screens.",
        "ar": "اختر الدقة ونسبة العرض وفعّل البحث الآمن على الشاشات المشتركة."
      },
      {
        "name": "Wallpaper Abyss",
        "url": "https://wall.alphacoders.com/",
        "en": "Browse wallpapers by game, character or series. Check image dimensions before downloading.",
        "ar": "تصفح الخلفيات حسب اللعبة أو الشخصية أو المسلسل وراجع الأبعاد."
      },
      {
        "name": "Gruvbox Wallpapers",
        "url": "https://gruvbox-wallpapers.pages.dev/",
        "en": "Choose images matched to a warm, muted desktop color palette.",
        "ar": "اختر خلفيات بألوان دافئة وهادئة متناسقة مع سطح المكتب."
      }
    ]
  },
  {
    "en": "Web development",
    "ar": "تطوير الويب",
    "sites": [
      {
        "name": "Flexbox Froggy",
        "url": "https://flexboxfroggy.com/",
        "en": "Move frogs with CSS to practice alignment and spacing in a few minutes.",
        "ar": "حرّك الضفادع بأوامر CSS للتدرب على المحاذاة والمسافات في دقائق."
      },
      {
        "name": "BrowserStack",
        "url": "https://www.browserstack.com/",
        "en": "Test a layout in other browsers and devices when your own screen looks fine. Extended testing can cost money.",
        "ar": "اختبر التصميم على متصفحات وأجهزة أخرى حتى لو بدا سليمًا عندك. قد تحتاج اشتراكًا للاختبارات المطولة."
      }
    ]
  },
  {
    "en": "Website checks",
    "ar": "فحص المواقع",
    "sites": [
      {
        "name": "Sucuri SiteCheck",
        "url": "https://sitecheck.sucuri.net/",
        "en": "Scan a public page for visible malware and blocklist warnings. A remote check cannot inspect private server files.",
        "ar": "افحص الصفحة العامة بحثًا عن برمجيات ضارة أو حظر. الفحص الخارجي لا يرى ملفات الخادم الخاصة."
      }
    ]
  },
  {
    "en": "Windows setup",
    "ar": "تجهيز ويندوز",
    "sites": [
      {
        "name": "Ninite",
        "url": "https://ninite.com/",
        "en": "Select several apps to install in one run after formatting a PC. Its catalog is limited.",
        "ar": "اختر عدة برامج لتثبيتها دفعة واحدة بعد الفورمات. القائمة محدودة."
      },
      {
        "name": "AlternativeTo",
        "url": "https://alternativeto.net/",
        "en": "Find a replacement for an app Ninite lacks. Filter by operating system and license before comparing votes.",
        "ar": "ابحث عن بديل لبرنامج غير موجود في ناينايت. حدد النظام والترخيص قبل مقارنة الأصوات."
      }
    ]
  },
  {
    "en": "Writing & revision",
    "ar": "الكتابة والمراجعة",
    "sites": [
      {
        "name": "Grammarly",
        "url": "https://www.grammarly.com/",
        "en": "Catch grammar and punctuation issues while drafting in English. Review tone suggestions before accepting.",
        "ar": "راجع القواعد والترقيم أثناء الكتابة بالإنجليزية ودقق اقتراحات النبرة قبل قبولها."
      },
      {
        "name": "QuillBot",
        "url": "https://quillbot.com/paraphrasing-tool",
        "en": "Compare alternative phrasings for a passage. Check that numbers, names and meaning survive the rewrite.",
        "ar": "قارن صياغات بديلة لفقرة وتأكد من بقاء الأرقام والأسماء والمعنى."
      },
      {
        "name": "Scribbr",
        "url": "https://www.scribbr.com/paraphrasing-tool/",
        "en": "Rework academic sentences and check citation formatting separately. Keep the original attribution.",
        "ar": "حسّن صياغة الجمل الأكاديمية وراجع تنسيق المراجع واحتفظ بنسبة الكلام لمصدره."
      }
    ]
  }
];
