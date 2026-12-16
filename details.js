// Visible features for each product. Keep the Arabic and English lists in the same order.
const appDetails = {
  "LocalSend": {
    en: ["Select files, folders or clipboard text and choose a nearby device by name.","Review incoming transfers before accepting them and choose a download folder."],
    ar: ["اختر ملفات أو مجلدات أو نص الحافظة ثم حدّد الجهاز القريب باسمه.","راجع طلبات النقل قبل قبولها وحدّد مجلد الحفظ."]
  },
  "ArtCraft Apps": {
    en: ["Install and update individual tools from the launcher.","Choose PhotoCraft for image editing, VectorCraft for illustrations or FilmCraft for video editing."],
    ar: ["ثبّت الأدوات التي تحتاجها وحدّثها من المشغّل.","اختر PhotoCraft للصور أو VectorCraft للرسوم المتجهة أو FilmCraft للمونتاج."]
  },
  "Everything": {
    en: ["Type part of a filename to filter the results as you type.","Combine a folder path with filters such as ext:pdf or size:>100mb."],
    ar: ["اكتب جزءًا من اسم الملف لتتقلّص النتائج فورًا.","اجمع مسار المجلد مع مرشح للامتداد مثل ext:pdf أو للحجم مثل size:>100mb."]
  },
  "7-Zip": {
    en: ["Create 7z and ZIP archives or extract files from RAR and ISO images.","Split a large archive into volumes and test its integrity before sending it."],
    ar: ["أنشئ أرشيفات 7z وZIP أو استخرج ملفات من RAR وصور ISO.","قسّم الأرشيف الكبير إلى أجزاء واختبر سلامته قبل الإرسال."]
  },
  "Stremio": {
    en: ["Browse films by genre and add series to your library.","Check the calendar for upcoming episodes and select a playback source from your add-ons."],
    ar: ["تصفّح الأفلام حسب النوع وأضف المسلسلات إلى مكتبتك.","راجع مواعيد الحلقات القادمة في التقويم واختر مصدر المشاهدة من الإضافات."]
  },
  "CapFrameX": {
    en: ["Capture frame times during a game and plot them over the recording.","Compare runs using average FPS and low-percentile results to check the effect of a graphics change."],
    ar: ["سجّل زمن كل إطار أثناء اللعب واعرضه على مخطط زمني.","قارن متوسط الإطارات ونتائج أبطأ الإطارات بين الجولات بعد تغيير إعدادات الرسومات."]
  },
  "BCU": {
    en: ["Select multiple installed programs and queue their uninstallers.","Review files, folders and registry entries left behind before deciding what to remove."],
    ar: ["حدّد عدة برامج لتشغيل أدوات إلغاء تثبيتها بالتتابع.","راجع الملفات والمجلدات ومدخلات السجل المتبقية قبل اختيار ما تريد حذفه."]
  },
  "OpenRGB": {
    en: ["Set colors and lighting modes for detected keyboards, fans and motherboard zones.","Save lighting profiles and switch between them without reconfiguring each device."],
    ar: ["اضبط الألوان وأنماط الإضاءة للوحة المفاتيح والمراوح ومناطق اللوحة الأم المدعومة.","احفظ ملفات إعدادات الإضاءة وبدّل بينها دون إعادة ضبط كل جهاز."]
  },
  "Screenbox": {
    en: ["Open a local movie or a network stream and switch audio or subtitle tracks.","Build a playback queue and change playback speed while watching."],
    ar: ["افتح فيلمًا محليًا أو بثًا شبكيًا وبدّل بين مسارات الصوت والترجمة.","أنشئ قائمة تشغيل وغيّر سرعة العرض أثناء المشاهدة."]
  },
  "Obsidian": {
    en: ["Write Markdown notes and link pages using double brackets.","Follow backlinks to see which notes mention a topic, or lay them out visually on a Canvas."],
    ar: ["اكتب ملاحظات ماركداون واربط الصفحات بأقواس مربعة مزدوجة.","تتبّع الروابط الخلفية لمعرفة الملاحظات التي تذكر موضوعًا أو رتّبها بصريًا على لوحة Canvas."]
  },
  "OBS Studio": {
    en: ["Arrange a game, webcam and overlays in a scene and switch scenes with hotkeys.","Balance microphone and desktop audio separately, then record locally or stream live."],
    ar: ["رتّب اللعبة والكاميرا والعناصر المتراكبة في مشهد وبدّل المشاهد بالاختصارات.","وازن صوت الميكروفون والجهاز كلًا على حدة ثم سجّل محليًا أو ابث مباشرة."]
  },
  "HandBrake": {
    en: ["Encode a video as MP4, MKV or WebM and set resolution, frame rate and quality.","Choose which audio tracks to keep and whether to burn subtitles into the picture."],
    ar: ["حوّل الفيديو إلى MP4 أو MKV أو WebM واضبط الدقة ومعدل الإطارات والجودة.","اختر مسارات الصوت التي تريد الاحتفاظ بها وحدّد ما إذا كنت تريد دمج الترجمة في الصورة."]
  },
  "ONLYOFFICE": {
    en: ["Open DOCX, XLSX and PPTX files in separate tabs.","Track revisions in a document, build charts from a spreadsheet and export a presentation to PDF."],
    ar: ["افتح ملفات DOCX وXLSX وPPTX في تبويبات منفصلة.","تتبّع تعديلات المستند وأنشئ مخططات من جدول البيانات وصدّر العرض إلى PDF."]
  },
  "Thunderbird": {
    en: ["Read mail from several accounts in a unified inbox or browse each account separately.","Sort messages with filters, tag follow-ups and turn meeting invitations into calendar events."],
    ar: ["اقرأ بريد عدة حسابات في صندوق موحّد أو تصفّح كل حساب منفردًا.","رتّب الرسائل بالمرشحات ووسم ما يحتاج متابعة وأضف دعوات الاجتماعات للتقويم."]
  },
  "DaVinci Resolve": {
    en: ["Trim clips on the timeline and match shots using color wheels and scopes.","Build composited effects in Fusion and mix dialogue, music and effects in Fairlight."],
    ar: ["قصّ المقاطع على الخط الزمني وطابق ألوان اللقطات بعجلات الألوان وأدوات القياس.","ركّب المؤثرات في Fusion وامزج الحوار والموسيقى والمؤثرات الصوتية في Fairlight."]
  },
  "Canva": {
    en: ["Start with a presentation, poster or social post template and replace its text, images and colors.","Invite collaborators to comment or edit, then export a PNG, PDF or video."],
    ar: ["ابدأ بقالب عرض أو ملصق أو منشور واستبدل نصوصه وصوره وألوانه.","ادعُ الآخرين للتعليق أو التحرير ثم صدّر التصميم كصورة PNG أو ملف PDF أو فيديو."]
  },
  "Steam": {
    en: ["Install games, schedule updates and move installed titles between library drives.","Check achievements, capture screenshots and sync saves for games that support Steam Cloud."],
    ar: ["ثبّت الألعاب وجدول التحديثات وانقل الألعاب بين أقراص المكتبة.","راجع الإنجازات والتقط صورًا وزامن الحفظ للألعاب التي تدعم Steam Cloud."]
  },
  "Epic Games Store": {
    en: ["Add games to a wishlist, redeem offers and install purchases from your library.","Verify installed files to repair a damaged game and manage automatic updates per title."],
    ar: ["أضف الألعاب لقائمة الرغبات واستفد من العروض وثبّت مشترياتك من المكتبة.","تحقّق من سلامة ملفات اللعبة لإصلاحها وأدر التحديثات التلقائية لكل لعبة."]
  },
  "GOG GALAXY": {
    en: ["Install GOG titles, verify files and roll back to an available earlier build.","Organize games with tags and filters and sync saves for supported titles."],
    ar: ["ثبّت ألعاب GOG وافحص ملفاتها وارجع إلى إصدار سابق عند توفره.","رتّب الألعاب بالوسوم والمرشحات وزامن ملفات الحفظ للألعاب المدعومة."]
  },
  "EA app": {
    en: ["Download games and manage expansion packs from each title’s library page.","Repair an installation, adjust download limits and invite friends to play."],
    ar: ["نزّل الألعاب وأدر التوسعات من صفحة كل لعبة في المكتبة.","أصلح التثبيت واضبط حدود التنزيل وادعُ الأصدقاء للعب."]
  },
  "Ubisoft Connect": {
    en: ["Install games, verify their files and manage downloadable content.","Track game challenges and redeem eligible rewards with Ubisoft Units."],
    ar: ["ثبّت الألعاب وتحقّق من ملفاتها وأدر المحتوى الإضافي.","تابع تحديات الألعاب واستبدل وحدات Ubisoft بالمكافآت المتاحة."]
  },
  "Battle.net": {
    en: ["Install individual Blizzard games and schedule automatic updates.","Use Scan and Repair to check a game’s files or switch versions where a test build is available."],
    ar: ["ثبّت ألعاب بليزارد وجدول تحديثاتها التلقائية.","افحص ملفات اللعبة وأصلحها أو بدّل بين الإصدارات عند توفر نسخة اختبارية."]
  },
  "Xbox app": {
    en: ["Browse the PC Game Pass catalog and choose an installation drive.","Manage installed games and add-ons, see who is online and join a party chat."],
    ar: ["تصفّح مكتبة PC Game Pass واختر قرص التثبيت.","أدر الألعاب والإضافات وتعرّف على الأصدقاء المتصلين وانضم إلى محادثة جماعية."]
  },
  "ChatGPT": {
    en: ["Upload a document and ask for a summary, a comparison or a table of specific fields.","Paste code and an error message to discuss a fix, or search the web for current information."],
    ar: ["ارفع مستندًا واطلب ملخصًا أو مقارنة أو جدولًا بحقول محددة.","ألصق الكود ورسالة الخطأ لمناقشة الحل أو ابحث في الويب عن معلومات حديثة."]
  },
  "Claude": {
    en: ["Attach several documents and ask for differences, recurring themes or a draft based on them.","Group chats and reference files in a project and revise an Artifact beside the conversation."],
    ar: ["أرفق عدة مستندات واطلب تحديد الفروق أو الموضوعات المتكررة أو إعداد مسودة منها.","اجمع المحادثات والملفات المرجعية في مشروع وعدّل المحتوى بجوار المحادثة."]
  },
  "Google Antigravity": {
    en: ["Open a codebase and ask an agent to plan changes across files.","Review proposed edits, terminal output and browser checks before accepting the work."],
    ar: ["افتح مجلد المشروع واطلب من الوكيل وضع خطة لتعديلات تشمل عدة ملفات.","راجع التعديلات ومخرجات الطرفية واختبارات المتصفح قبل قبول العمل."]
  },
  "Gemini": {
    en: ["Ask questions about an uploaded photo or document and refine the answer in conversation.","Use Deep Research to review a research plan and generate a report with links to the material it used."],
    ar: ["اطرح أسئلة عن صورة أو مستند مرفوع ونقّح الإجابة بالمحادثة.","راجع خطة البحث المعمّق وأنشئ تقريرًا يتضمن روابط المواد المستخدمة."]
  },
  "WhatsApp": {
    en: ["Link your computer to your phone account and send documents, voice notes and photos from the desktop.","Start a voice or video call in the desktop app and share your screen during a call."],
    ar: ["اربط الكمبيوتر بحساب هاتفك وأرسل المستندات والرسائل الصوتية والصور من سطح المكتب.","ابدأ مكالمة صوتية أو مرئية من التطبيق وشارك شاشتك أثناء المكالمة."]
  },
  "Telegram": {
    en: ["Group chats into folders and keep personal files or links in Saved Messages.","Schedule a message for later or search a chat by sender and date."],
    ar: ["نظّم المحادثات في مجلدات واحفظ ملفاتك وروابطك في الرسائل المحفوظة.","جدول رسالة لوقت لاحق أو ابحث في المحادثة بالمرسل والتاريخ."]
  },
  "Discord": {
    en: ["Create text, forum and voice channels with access controlled by roles.","Share a game window or your entire screen and set individual voice levels for participants."],
    ar: ["أنشئ قنوات نصية وصوتية ومنتديات وحدّد الوصول حسب الأدوار.","شارك نافذة اللعبة أو الشاشة كاملة واضبط صوت كل مشارك على حدة."]
  },
  "Godot": {
    en: ["Assemble scenes from nodes for sprites, physics, cameras and UI.","Connect events with signals and write game logic in GDScript or C# using the .NET edition."],
    ar: ["ركّب المشاهد من عُقد للصور والفيزياء والكاميرات والواجهة.","اربط الأحداث بالإشارات واكتب منطق اللعبة بلغة GDScript أو بلغة C# في إصدار ‎.NET."]
  },
  "Unity": {
    en: ["Build scenes from GameObjects, attach C# components and reuse configured objects as prefabs.","Import assets, animate characters and create builds for installed target platforms."],
    ar: ["أنشئ مشاهد من كائنات اللعبة وأضف مكوّنات C# واحفظ الكائنات المعدّة لإعادة استخدامها.","استورد الأصول وحرّك الشخصيات وأنشئ نسخًا للمنصات المثبتة."]
  },
  "Unreal Engine": {
    en: ["Combine Blueprint graphs with C++ classes to control gameplay.","Build environments with landscape tools and animate cinematic sequences in Sequencer."],
    ar: ["ادمج مخططات Blueprint مع أصناف C++ للتحكم في اللعب.","أنشئ البيئات بأدوات التضاريس وحرّك اللقطات السينمائية في Sequencer."]
  },
  "Blender": {
    en: ["Model and sculpt meshes, unwrap UVs and paint textures.","Rig characters, animate with keyframes and render with Eevee or Cycles."],
    ar: ["نمذج المجسمات وانحتها وافرد خرائط UV وارسم الخامات.","جهّز هياكل الشخصيات وحرّكها بالإطارات المفتاحية وصيّر المشاهد باستخدام Eevee أو Cycles."]
  },
  "draw.io": {
    en: ["Drag shapes onto a canvas and connect them with lines that follow when you move a shape.","Put parts of a diagram on separate layers and export to SVG, PNG or PDF."],
    ar: ["اسحب الأشكال إلى اللوحة واربطها بخطوط تتحرك معها.","وزّع أجزاء المخطط على طبقات منفصلة وصدّره إلى SVG أو PNG أو PDF."]
  },
  "Git": {
    en: ["Stage selected changes, record commits and compare file versions.","Create a branch for an experiment, merge it back and synchronize commits with a remote repository."],
    ar: ["حدّد التعديلات المراد حفظها وسجّلها وقارن إصدارات الملفات.","أنشئ فرعًا للتجربة ثم ادمجه وزامن التغييرات مع مستودع بعيد."]
  },
  "Docker Desktop": {
    en: ["Build images from a Dockerfile and run containers with mapped ports and mounted volumes.","Inspect container logs, open a terminal inside a running service and monitor resource use."],
    ar: ["ابنِ الصور من Dockerfile وشغّل الحاويات مع ربط المنافذ ووحدات التخزين.","افحص السجلات وافتح طرفية داخل الخدمة العاملة وراقب استهلاك الموارد."]
  },
  "Python": {
    en: ["Run a script from the terminal or test expressions in the interactive interpreter.","Read CSV and JSON files, work with paths and automate file operations using the standard library."],
    ar: ["شغّل نصًا برمجيًا من الطرفية أو جرّب التعليمات في المفسّر التفاعلي.","اقرأ ملفات CSV وJSON وتعامل مع المسارات وأتمت عمليات الملفات بالمكتبة القياسية."]
  },
  "Wireshark": {
    en: ["Open a saved packet capture and inspect protocol fields, timestamps and packet sizes.","Use display filters and timing graphs to investigate retransmissions on your own network."],
    ar: ["افتح تسجيلًا للحزم وافحص حقول البروتوكولات والتوقيت والأحجام.","استخدم مرشحات العرض ومخططات التوقيت للتحقق من إعادة الإرسال في شبكتك."]
  },
  "WizTree": {
    en: ["Scan a drive or folder and expand directories in order of space used.","Switch between a treemap and a sortable file list, or export results to CSV."],
    ar: ["افحص قرصًا أو مجلدًا واستعرض المجلدات حسب المساحة المستخدمة.","بدّل بين خريطة المساحة وقائمة الملفات القابلة للفرز أو صدّر النتائج إلى CSV."]
  },
  "HWiNFO": {
    en: ["Identify the motherboard, memory modules, drives and attached devices.","Track current, minimum, maximum and average sensor readings and log them to CSV."],
    ar: ["تعرّف على اللوحة الأم ووحدات الذاكرة والأقراص والأجهزة المتصلة.","تابع القراءات الحالية والدنيا والعليا والمتوسطة للمستشعرات وسجّلها في CSV."]
  },
  "CrystalDiskInfo": {
    en: ["Read drive firmware, interface type, temperature and power-on hours.","Inspect individual SMART attributes such as reallocated sectors or SSD wear where supported."],
    ar: ["اعرض إصدار البرنامج الثابت ونوع الاتصال والحرارة وساعات التشغيل.","افحص مؤشرات SMART مثل القطاعات المعاد تخصيصها أو تآكل أقراص SSD عند دعمها."]
  },
  "OCCT": {
    en: ["Select a CPU, memory, graphics or VRAM test and set its duration.","Monitor temperatures, clock speeds and detected calculation errors during the run."],
    ar: ["اختر اختبار المعالج أو الذاكرة أو الرسومات أو ذاكرة البطاقة وحدّد المدة.","راقب الحرارة والترددات وأخطاء الحساب المكتشفة أثناء الاختبار."]
  },
  "MemTest64": {
    en: ["Choose how much available RAM to test and how long to run the test.","Watch the pass and error counts while the portable utility runs inside Windows."],
    ar: ["حدّد مقدار الذاكرة المتاحة المراد اختبارها ومدة التشغيل.","راقب عدد الجولات والأخطاء أثناء عمل الأداة المحمولة داخل ويندوز."]
  },
  "CPU-Z": {
    en: ["Check CPU model, core count, multiplier and live clock speed.","Read memory timings and compare the SPD profiles stored on individual RAM modules."],
    ar: ["تحقّق من طراز المعالج وعدد الأنوية ومعامل الضرب والتردد اللحظي.","اقرأ توقيتات الذاكرة وقارن ملفات SPD المخزنة على كل شريحة."]
  },
  "GPU-Z": {
    en: ["Read GPU model, BIOS version, memory type and PCIe link width.","Run the built-in render test to check the active link and log sensor values while a game runs."],
    ar: ["اعرض طراز البطاقة وإصدار BIOS ونوع الذاكرة وعرض اتصال PCIe.","استخدم اختبار التصيير المدمج لفحص الاتصال وسجّل قراءات المستشعرات أثناء اللعب."]
  },
  "Firefox": {
    en: ["Open the same site in separate containers for work and personal accounts.","Use Reader View to simplify an article and Picture-in-Picture to keep a video above other windows."],
    ar: ["افتح الموقع نفسه في حاويات مستقلة لحسابات العمل والحسابات الشخصية.","بسّط المقال بوضع القراءة وشاهد الفيديو في نافذة عائمة فوق النوافذ الأخرى."]
  },
  "Zen Browser": {
    en: ["Pin frequently used sites in the sidebar and arrange tabs in named workspaces.","Open a link in a temporary Glance preview or place two tabs side by side in Split View."],
    ar: ["ثبّت المواقع المتكررة في الشريط الجانبي ورتّب التبويبات في مساحات عمل مسماة.","عاين رابطًا مؤقتًا باستخدام Glance أو اعرض تبويبين جنبًا إلى جنب."]
  },
  "LibreWolf": {
    en: ["Manage blocking lists and per-site rules through the bundled uBlock Origin extension.","Add cookie exceptions for sites where you want to stay signed in after closing the browser."],
    ar: ["أدر قوائم الحجب وقواعد المواقع في إضافة uBlock Origin المدمجة.","أضف استثناءات لملفات الارتباط للمواقع التي تريد بقاء تسجيل الدخول فيها بعد الإغلاق."]
  },
  "Helium": {
    en: ["Install Chromium extensions from the Chrome Web Store and manage them in the extensions page.","Inspect blocked requests and change site-specific filtering through Helium’s bundled blocker."],
    ar: ["ثبّت إضافات كروميوم من متجر كروم وأدرها من صفحة الإضافات.","راجع الطلبات المحجوبة وغيّر إعدادات التصفية لكل موقع باستخدام أداة الحجب المدمجة."]
  },
  "Ladybird": {
    en: ["Load the same page in Ladybird and another browser to compare CSS layout and JavaScript behavior.","Use its independent rendering engine to check whether a site relies on behavior specific to another browser."],
    ar: ["افتح الصفحة في ليدي بيرد ومتصفح آخر لمقارنة تنسيق CSS وسلوك جافاسكربت.","اختبر بمحرك العرض المستقل ما إذا كان الموقع يعتمد على سلوك خاص بمتصفح آخر."]
  },
  "Talon": {
    en: ["Review proposed Windows changes and choose which bundled apps to remove.","Apply selected Windows preferences together and leave components you still use installed."],
    ar: ["راجع تغييرات ويندوز المقترحة واختر التطبيقات المرفقة التي تريد إزالتها.","طبّق التفضيلات المختارة معًا واحتفظ بالمكوّنات التي ما زلت تستخدمها."]
  },
  "Visual Studio Code": {
    en: ["Set breakpoints, step through code and inspect variables in the debugger.","Stage individual changes in the Git view and run build or test commands in the integrated terminal."],
    ar: ["ضع نقاط توقف وتتبّع تنفيذ الكود وافحص المتغيرات في مصحح الأخطاء.","حدّد تعديلات منفردة في عرض Git وشغّل أوامر البناء والاختبار في الطرفية المدمجة."]
  },
  "AltSnap": {
    en: ["Hold Alt and drag inside a window to move it, or use the other mouse button to resize it.","Change the modifier key and exclude apps that already use the same mouse shortcuts."],
    ar: ["اضغط Alt واسحب داخل النافذة لتحريكها أو استخدم زر الفأرة الآخر لتغيير حجمها.","غيّر مفتاح الاختصار واستثنِ التطبيقات التي تستخدم حركات الفأرة نفسها."]
  },
  "Twinkle Tray": {
    en: ["Use a separate brightness slider for each supported monitor or link the sliders together.","Assign brightness hotkeys and schedule changes for different times of day."],
    ar: ["اضبط السطوع لكل شاشة مدعومة بمؤشر مستقل أو اربط المؤشرات معًا.","عيّن اختصارات للسطوع وجدول تغيّره حسب الوقت."]
  },
  "Nilesoft Shell": {
    en: ["Rename, reorder or hide entries in File Explorer’s right-click menu.","Add commands that appear only for selected file types, folders or the desktop."],
    ar: ["غيّر أسماء عناصر قائمة النقر الأيمن في المستكشف ورتّبها أو أخفها.","أضف أوامر تظهر لأنواع ملفات محددة أو للمجلدات أو لسطح المكتب فقط."]
  },
  "EarTrumpet": {
    en: ["Open a tray mixer to change or mute one app without changing the others.","Move an app’s audio between active outputs, such as a USB headset and monitor speakers."],
    ar: ["اضبط صوت تطبيق واحد أو اكتمه من علبة النظام دون تغيير البقية.","انقل صوت التطبيق بين المخارج النشطة مثل سماعة USB ومكبرات الشاشة."]
  },
  "Notepads": {
    en: ["Open text files in tabs and compare unsaved edits with the saved version in the diff viewer.","Press Alt+P in a Markdown file to see the formatted preview beside the source."],
    ar: ["افتح الملفات في تبويبات وقارن تعديلاتك بالنسخة المحفوظة في عارض الفروق.","اضغط Alt+P في ملف ماركداون لمعاينة التنسيق بجوار النص الأصلي."]
  },
  "ShareX": {
    en: ["Capture a region, window or scrolling page, then crop, blur or annotate the result.","Assign a hotkey to save the image, copy it to the clipboard or send it to a configured destination."],
    ar: ["التقط منطقة أو نافذة أو صفحة ممتدة ثم قصّ الصورة أو موّه جزءًا منها أو أضف شرحًا.","عيّن اختصارًا لحفظ الصورة أو نسخها للحافظة أو إرسالها إلى وجهة تختارها."]
  },
  "IconViewer": {
    en: ["Open the Icons tab in the properties of a supported EXE or DLL file.","Inspect available icon sizes and color depths, then copy or save the selected icon."],
    ar: ["افتح تبويب الأيقونات من خصائص ملف EXE أو DLL مدعوم.","افحص المقاسات وأعماق الألوان المتاحة ثم انسخ الأيقونة المختارة أو احفظها."]
  },
  "Flow Launcher": {
    en: ["Open the search bar with a keyboard shortcut and type an app name, file path or calculation.","Set plugin keywords to send a query to a specific search engine or command."],
    ar: ["افتح شريط البحث باختصار واكتب اسم تطبيق أو مسار ملف أو عملية حسابية.","حدّد كلمات مفتاحية للإضافات لتوجيه الاستعلام إلى محرك بحث أو أمر محدد."]
  },
  "BeWidgets": {
    en: ["Add desktop widgets for the time, photos, weather and application shortcuts.","Set the position, size and appearance of each widget independently."],
    ar: ["أضف عناصر للوقت والصور والطقس واختصارات التطبيقات على سطح المكتب.","حدّد موضع كل عنصر وحجمه ومظهره بصورة مستقلة."]
  },
  "FreeFileSync": {
    en: ["Compare two folders by file time and size or by file contents.","Choose a two-way sync or a one-way mirror and save the job for later runs."],
    ar: ["قارن مجلدين حسب وقت الملفات وحجمها أو حسب محتواها.","اختر المزامنة في الاتجاهين أو المطابقة في اتجاه واحد واحفظ المهمة لتكرارها."]
  },
  "Chocolatey": {
    en: ["Search package repositories and install several named Windows packages from the terminal.","List installed packages, check for outdated versions and upgrade a selected package."],
    ar: ["ابحث في المستودعات وثبّت عدة حزم ويندوز بأسمائها من الطرفية.","اعرض الحزم المثبتة وتحقّق من الإصدارات القديمة وحدّث حزمة تختارها."]
  },
  "FxSound": {
    en: ["Choose an output device and tune individual bands in the equalizer.","Adjust bass, clarity and dynamic boost, then save the combination as a custom preset."],
    ar: ["اختر مخرج الصوت واضبط نطاقات التردد في المعادل.","عدّل الجهير والوضوح والتعزيز الديناميكي واحفظ التوليفة كإعداد مخصص."]
  },
  "Rainmeter": {
    en: ["Load desktop skins for CPU load, memory use, network activity or a clock.","Move and layer skins, edit their configuration files and save the arrangement as a layout."],
    ar: ["حمّل قوالب تعرض استهلاك المعالج والذاكرة ونشاط الشبكة أو الساعة.","حرّك القوالب ورتّب طبقاتها وعدّل ملفات إعدادها واحفظ التخطيط."]
  },
  "VLC": {
    en: ["Open a disc, a local file or a stream URL and select the audio and subtitle tracks.","Correct subtitle timing or audio delay during playback and adjust speed without editing the file."],
    ar: ["افتح قرصًا أو ملفًا أو رابط بث وحدّد مسارات الصوت والترجمة.","صحّح توقيت الترجمة أو تأخّر الصوت وعدّل السرعة أثناء المشاهدة دون تحرير الملف."]
  },
  "Fan Control": {
    en: ["Identify which detected control drives each fan and choose its temperature sensor.","Plot fan speed against temperature and combine curves to respond to the hotter component."],
    ar: ["حدّد المروحة المرتبطة بكل متحكم مكتشف واختر مستشعر الحرارة.","ارسم علاقة السرعة بالحرارة واجمع المنحنيات للاستجابة للمكوّن الأعلى حرارة."]
  },
  "Audacity": {
    en: ["Record a microphone, split clips and align multiple tracks on a timeline.","Apply fades, normalize volume and export a mix to WAV, MP3 or FLAC."],
    ar: ["سجّل من الميكروفون وقسّم المقاطع وحاذِ المسارات على الخط الزمني.","طبّق التلاشي واضبط مستوى الصوت وصدّر المزيج بصيغة WAV أو MP3 أو FLAC."]
  },
  "ZoomIt": {
    en: ["Magnify part of the desktop and draw arrows, boxes or text over the screen.","Use LiveZoom to interact with a magnified app or start a countdown timer during a break."],
    ar: ["كبّر جزءًا من سطح المكتب وارسم أسهمًا أو مربعات أو نصوصًا على الشاشة.","تفاعل مع التطبيق المكبّر عبر LiveZoom أو شغّل مؤقتًا تنازليًا للاستراحة."]
  },
  "AutoHotkey": {
    en: ["Bind a keyboard shortcut to open an app, move a window or insert text.","Create abbreviations that expand into phrases and limit shortcuts to a particular active window."],
    ar: ["اربط اختصارًا بفتح تطبيق أو تحريك نافذة أو إدخال نص.","أنشئ اختصارات كتابية تتمدد إلى عبارات وخصّص بعضها لنافذة نشطة بعينها."]
  },
  "Mica For Everyone": {
    en: ["Choose a backdrop type and title bar color for compatible Windows applications.","Create separate rules by process or window class and leave exceptions at their default appearance."],
    ar: ["اختر تأثير الخلفية ولون شريط العنوان للتطبيقات المتوافقة.","أنشئ قواعد حسب العملية أو فئة النافذة واترك الاستثناءات بمظهرها الافتراضي."]
  },
  "SuperF4": {
    en: ["Press Ctrl+Alt+F4 to terminate the app in the foreground when normal closing fails.","Use Win+F4 to select a window with the pointer, or press Escape to cancel selection."],
    ar: ["اضغط Ctrl+Alt+F4 لإنهاء التطبيق الأمامي عند تعذر إغلاقه بالطريقة العادية.","استخدم Win+F4 لتحديد نافذة بالمؤشر أو Escape لإلغاء التحديد."]
  },
  "Keyviz": {
    en: ["Display pressed keys and mouse actions in an overlay during a demonstration.","Adjust the placement, size and display duration, or filter out ordinary keystrokes to show shortcuts."],
    ar: ["اعرض المفاتيح المضغوطة وحركات الفأرة فوق الشاشة أثناء الشرح.","اضبط الموضع والحجم ومدة العرض أو أخفِ الضغطات العادية لإظهار الاختصارات."]
  },
  "Deskflow": {
    en: ["Arrange computers in a screen layout and move the pointer past an edge to control the next machine.","Type on the selected computer and share clipboard text between connected systems."],
    ar: ["رتّب الأجهزة في مخطط للشاشات وحرّك المؤشر عبر الحافة للتحكم بالجهاز المجاور.","اكتب على الجهاز المحدد وشارك نص الحافظة بين الأنظمة المتصلة."]
  },
  "PDF24 Creator": {
    en: ["Print from a Windows application to the PDF24 virtual printer to create a PDF.","Drag pages between documents, reorder or remove pages, and compress the result for emailing."],
    ar: ["اطبع من أي برنامج يدعم الطباعة إلى طابعة PDF24 الافتراضية لإنشاء ملف PDF.","اسحب الصفحات بين المستندات وغيّر ترتيبها أو احذفها واضغط النتيجة لإرسالها بالبريد."]
  },
  "File Converter": {
    en: ["Right-click selected files in Explorer and choose an output preset for images, audio or video.","Create presets with options such as image size, quality and destination filename."],
    ar: ["انقر بالزر الأيمن على الملفات المحددة واختر صيغة إخراج للصور أو الصوت أو الفيديو.","أنشئ إعدادات مسبقة تشمل حجم الصورة والجودة واسم الملف الناتج."]
  },
  "KeePassXC": {
    en: ["Create an encrypted KDBX database and organize logins into groups with website addresses and notes.","Generate passwords, store one-time codes and fill matching sites with the paired browser extension."],
    ar: ["أنشئ قاعدة KDBX مشفرة ونظّم الحسابات في مجموعات مع روابط المواقع والملاحظات.","ولّد كلمات مرور واحفظ رموز التحقق واملأ بيانات المواقع بإضافة المتصفح المقترنة."]
  },
  "Kinana": {
    en: ["Save login details and bank cards in an encrypted vault on the computer.","Search saved entries, copy a credential and lock the vault when you finish."],
    ar: ["احفظ بيانات الدخول والبطاقات البنكية في خزنة كنانة المشفّرة على الكمبيوتر.","ابحث في العناصر المحفوظة وانسخ بيانات الدخول ثم اقفل الخزنة عند الانتهاء."]
  },
  "StartAllBack": {
    en: ["Choose a Start menu style and change the appearance and behavior of the taskbar.","Adjust taskbar icon size, grouping and position and restore classic Explorer controls."],
    ar: ["اختر نمط قائمة ابدأ وغيّر مظهر شريط المهام وسلوكه.","اضبط حجم أيقونات الشريط وتجميعها وموضعها واستعد عناصر المستكشف التقليدية."]
  },
  "Cloudflare WARP": {
    en: ["Use DNS-only mode to send name lookups to Cloudflare or enable WARP to tunnel device traffic.","Check the connection state and pause the tunnel temporarily when troubleshooting a site."],
    ar: ["استخدم وضع DNS فقط لإرسال استعلامات الأسماء إلى كلاودفلير أو فعّل WARP لتمرير اتصال الجهاز عبر نفق.","تحقّق من حالة الاتصال وأوقف النفق مؤقتًا لتشخيص مشكلة في موقع."]
  },
  "Files": {
    en: ["Open folders in tabs and split the window into two independent panes.","Drag files between panes, preview documents and use tags to group items across folders."],
    ar: ["افتح المجلدات في تبويبات واقسم النافذة إلى لوحتين مستقلتين.","اسحب الملفات بين اللوحتين وعاين المستندات ونظّم العناصر بالوسوم عبر المجلدات."]
  },
  "MiniTool Partition Wizard": {
    en: ["View disk layouts, partitions and unallocated space in a graphical map.","Queue resize, move and format operations and inspect the proposed layout before applying it."],
    ar: ["اعرض الأقراص والأقسام والمساحة غير المخصصة على خريطة رسومية.","جهّز عمليات تغيير الحجم والنقل والتهيئة وراجع التقسيم المقترح قبل تطبيقه."]
  },
  "VirtualBox": {
    en: ["Create a virtual machine, assign RAM and virtual disks, and boot an operating system installer from an ISO.","Take snapshots before experiments and configure shared folders with Guest Additions."],
    ar: ["أنشئ جهازًا افتراضيًا وحدّد الذاكرة والأقراص وأقلع من ملف ISO لتثبيت النظام.","احفظ لقطة قبل التجربة واضبط المجلدات المشتركة باستخدام إضافات الضيف."]
  },
  "UTM": {
    en: ["Select virtualization or emulation when creating a guest on a Mac.","Choose the guest architecture, memory and virtual drives and attach a boot image."],
    ar: ["اختر الافتراضية أو المحاكاة عند إنشاء نظام ضيف على ماك.","حدّد معمارية الضيف والذاكرة والأقراص الافتراضية واربط صورة الإقلاع."]
  },
  "Hyper-V": {
    en: ["Create a Windows or Linux guest and allocate virtual processors, memory and VHDX disks.","Connect guests to virtual switches and create checkpoints before changing the guest system."],
    ar: ["أنشئ نظام ويندوز أو لينكس ضيفًا وخصّص المعالجات والذاكرة وأقراص VHDX.","اربط الأنظمة بمبدّلات افتراضية واحفظ نقاط تحقق قبل تعديل النظام الضيف."]
  },
  "KVM": {
    en: ["Provide hardware-assisted virtual CPUs and memory management through the Linux kernel.","Pair KVM with QEMU and a manager such as virt-manager to configure and run guests."],
    ar: ["وفّر معالجات افتراضية وإدارة للذاكرة بدعم من العتاد عبر نواة لينكس.","اربط KVM مع QEMU وأداة مثل virt-manager لضبط الأنظمة الضيفة وتشغيلها."]
  },
  "QEMU": {
    en: ["Emulate a complete machine with a selected CPU architecture, storage controller and virtual network card.","Create and convert virtual disk images with qemu-img and boot from a disk or ISO."],
    ar: ["حاكِ جهازًا كاملًا بمعمارية معالج ومتحكم تخزين وبطاقة شبكة افتراضية تختارها.","أنشئ صور الأقراص وحوّلها باستخدام qemu-img وأقلع من قرص أو ملف ISO."]
  },
  "XCP-ng": {
    en: ["Install a Xen-based virtualization host and allocate its CPU, memory and storage to guest systems.","Group hosts into pools and use Xen Orchestra to manage virtual machines and backups."],
    ar: ["ثبّت مضيفًا مبنيًا على Xen ووزّع المعالج والذاكرة والتخزين على الأنظمة الضيفة.","اجمع المضيفات في مجموعات واستخدم Xen Orchestra لإدارة الأجهزة الافتراضية والنسخ الاحتياطية."]
  },
  "RustDesk": {
    en: ["Connect to a remote computer with its device ID and a password or approval from the other person.","Transfer files and select a remote display when the other computer has multiple monitors."],
    ar: ["اتصل بجهاز بعيد بمعرّفه وكلمة المرور أو بموافقة الطرف الآخر.","انقل الملفات واختر الشاشة البعيدة إذا كان للجهاز أكثر من شاشة."]
  },
  "Parsec": {
    en: ["Stream a host desktop to another computer and forward keyboard, mouse or controller input.","Adjust resolution, frame rate and bandwidth limits to suit the connection."],
    ar: ["ابث سطح المكتب إلى كمبيوتر آخر ومرّر إدخال لوحة المفاتيح والفأرة أو يد التحكم.","اضبط الدقة ومعدل الإطارات وحدّ النطاق الترددي حسب الاتصال."]
  },
  "AnyDesk": {
    en: ["Request a connection by address and let the person at the remote device approve session permissions.","Switch between monitors, exchange files and use chat during a support session."],
    ar: ["اطلب الاتصال بالعنوان ودع مستخدم الجهاز البعيد يوافق على صلاحيات الجلسة.","تنقّل بين الشاشات وتبادل الملفات واستخدم المحادثة أثناء جلسة الدعم."]
  },
  "f.lux": {
    en: ["Set different screen color temperatures for daytime, evening and bedtime.","Use local sunset times to schedule transitions or pause adjustments for color-sensitive work."],
    ar: ["اضبط حرارة ألوان مختلفة للنهار والمساء ووقت النوم.","جدول الانتقال حسب الغروب المحلي أو أوقف التعديل مؤقتًا عند العمل على الألوان."]
  },
  "CrystalDiskMark": {
    en: ["Select the target drive, test size and number of runs.","Compare read and write results at different block sizes and queue depths."],
    ar: ["حدّد القرص وحجم الاختبار وعدد مرات التشغيل.","قارن نتائج القراءة والكتابة عند أحجام كتل وأعماق طوابير مختلفة."]
  },
  "GlazeWM": {
    en: ["Tile windows automatically and use shortcuts to move focus, resize panes or switch workspaces.","Edit the configuration to set gaps, keybindings and rules for floating windows."],
    ar: ["رتّب النوافذ تلقائيًا واستخدم الاختصارات للتنقل وتغيير الأحجام وتبديل مساحات العمل.","عدّل ملف الإعداد لضبط المسافات والاختصارات وقواعد النوافذ العائمة."]
  },
  "NanaZip": {
    en: ["Create 7z and ZIP archives from Explorer and extract selected files into a separate folder.","Open an archive to browse its contents or test it for errors before extraction."],
    ar: ["أنشئ أرشيفات 7z وZIP من المستكشف واستخرج ملفات محددة إلى مجلد منفصل.","افتح الأرشيف لاستعراض محتوياته أو فحصه بحثًا عن أخطاء قبل الاستخراج."]
  },
  "WinDirStat": {
    en: ["Scan selected drives or a folder and sort its subfolders by their share of used space.","Select a rectangle on the map to locate the file in the tree and inspect its extension."],
    ar: ["افحص أقراصًا محددة أو مجلدًا ورتّب مجلداته الفرعية حسب حصتها من المساحة.","اختر مستطيلًا من الخريطة لتحديد الملف في الشجرة ومعرفة امتداده."]
  },
  "SpaceSniffer": {
    en: ["Open a drive as a map of nested rectangles whose sizes represent disk usage.","Double-click to zoom into a folder and filter the map by filename, size or age."],
    ar: ["افتح القرص كخريطة مستطيلات متداخلة تتناسب مساحتها مع حجم الملفات.","انقر مرتين لتكبير مجلد ورشّح الخريطة حسب الاسم أو الحجم أو عمر الملف."]
  },
  "OFGB": {
    en: ["Review Windows promotional settings for the lock screen, Start menu and File Explorer in one window.","Toggle each suggestion type separately so you can keep useful tips enabled."],
    ar: ["راجع إعدادات الاقتراحات الترويجية لشاشة القفل وقائمة ابدأ والمستكشف في نافذة واحدة.","غيّر كل نوع من الاقتراحات منفردًا لتحتفظ بالتلميحات المفيدة."]
  },
  "Rufus": {
    en: ["Choose a USB device and a boot image for a Windows installer or Linux live system.","Select GPT or MBR and check the target firmware mode before writing the USB."],
    ar: ["اختر وحدة USB وصورة إقلاع لتثبيت ويندوز أو تشغيل نظام لينكس مباشر.","حدّد GPT أو MBR وراجع وضع الإقلاع المستهدف قبل الكتابة على الوحدة."]
  },
  "Zotero": {
    en: ["Save a paper and its bibliographic information from a browser with Zotero Connector.","Annotate PDFs, organize references in collections and change citation styles in a document."],
    ar: ["احفظ البحث وبياناته المرجعية من المتصفح باستخدام Zotero Connector.","علّق على ملفات PDF ونظّم المراجع في مجموعات وغيّر نمط الاقتباس في المستند."]
  },
  "VSCodium": {
    en: ["Edit a project with a file tree, global search, integrated terminal and Git controls.","Install language servers, themes and formatters from Open VSX and set preferences per workspace."],
    ar: ["حرّر المشروع عبر شجرة الملفات والبحث الشامل والطرفية وأدوات Git.","ثبّت خوادم اللغات والسمات وأدوات التنسيق من Open VSX واضبط كل مساحة عمل."]
  },
  "Zed": {
    en: ["Jump from a symbol to its definition, rename it across files and inspect language diagnostics.","Share a project for live editing and follow another person’s cursor through the code."],
    ar: ["انتقل إلى تعريف الرمز وأعد تسميته عبر الملفات وراجع تشخيصات اللغة.","شارك مشروعًا للتحرير المباشر وتابع مؤشر مشارك آخر داخل الكود."]
  },
  "Postman": {
    en: ["Build an HTTP request with parameters, headers, authentication and a body, then inspect the response.","Group requests in collections and write tests for status codes or returned values."],
    ar: ["أنشئ طلب HTTP بالمعاملات والترويسات والمصادقة والمحتوى ثم افحص الاستجابة.","اجمع الطلبات واكتب اختبارات لرموز الحالة أو القيم المسترجعة."]
  },
  "Neovim": {
    en: ["Navigate and edit with Vim motions, text objects and repeatable macros.","Split the terminal into panes and configure language servers and keybindings with Lua."],
    ar: ["تنقّل وحرّر بحركات Vim ووحدات النص والأوامر القابلة للتكرار.","اقسم الطرفية إلى لوحات واضبط خوادم اللغات والاختصارات بلغة Lua."]
  },
  "JetBrains Toolbox": {
    en: ["Install JetBrains IDEs, choose a release channel and manage updates from one menu.","Keep several versions side by side and reopen recent projects in their associated IDE."],
    ar: ["ثبّت بيئات JetBrains واختر قناة الإصدار وأدر التحديثات من قائمة واحدة.","احتفظ بعدة إصدارات جنبًا إلى جنب وافتح المشاريع الأخيرة في بيئاتها المرتبطة."]
  },
  "Process Explorer": {
    en: ["Expand the process tree to see which app started a child process and monitor its CPU and memory use.","Search for a filename or DLL and inspect handles or modules in the lower pane."],
    ar: ["وسّع شجرة العمليات لمعرفة التطبيق الذي بدأ عملية فرعية وراقب المعالج والذاكرة.","ابحث باسم ملف أو مكتبة DLL وافحص المقابض أو الوحدات في اللوحة السفلية."]
  },
  "Krita": {
    en: ["Draw with pressure-sensitive brushes and use a stabilizer to smooth hand-drawn lines.","Separate line art, color and shading into layers, then edit areas with masks."],
    ar: ["ارسم بفرش حساسة للضغط واستخدم مثبّت الخطوط لتنعيم الرسم اليدوي.","افصل الخطوط والألوان والتظليل في طبقات ثم عدّل مناطق محددة بالأقنعة."]
  },
  "Joplin": {
    en: ["Organize notes and to-dos into notebooks, attach files and find items by tag.","Clip articles from a browser and edit notes in Markdown or the rich-text editor."],
    ar: ["نظّم الملاحظات والمهام في دفاتر وأرفق الملفات وابحث بالوسوم.","احفظ مقالات من المتصفح وحرّر الملاحظات بماركداون أو بمحرر النص المنسّق."]
  },
  "Rnote": {
    en: ["Sketch with a pen, add geometric shapes and move or resize selected strokes.","Import a PDF for handwritten annotations and export the marked pages."],
    ar: ["ارسم بالقلم وأضف أشكالًا هندسية وانقل الخطوط المحددة أو غيّر حجمها.","استورد ملف PDF للتعليق بالقلم وصدّر الصفحات بعد تعديلها."]
  },
  "Saber": {
    en: ["Write with a stylus on lined or grid paper and highlight passages on imported PDFs.","Organize pages in notebooks and use inverted colors to read handwritten notes in dark mode."],
    ar: ["اكتب بالقلم على ورق مسطّر أو مربعات وظلّل مقاطع من ملفات PDF المستوردة.","نظّم الصفحات في دفاتر واعكس الألوان لقراءة الملاحظات بخط اليد في الوضع الداكن."]
  },
  "Waraqa": {
    en: ["Read a PDF, edit existing Arabic or English text, add a signature and rearrange pages.","Merge PDFs, convert images to PDF and extract text from scanned Arabic pages using OCR."],
    ar: ["اقرأ ملفات PDF وعدّل نصوصها العربية والإنجليزية وأضف توقيعًا وأعد ترتيب الصفحات.","ادمج الملفات وحوّل الصور إلى PDF واستخرج النص من الصفحات العربية الممسوحة بالتعرّف الضوئي."]
  },
  "foobar2000": {
    en: ["Browse local tracks by tags, edit album metadata and build playlists.","Use ReplayGain to even out playback volume and convert files with configured encoders on Windows."],
    ar: ["تصفّح المقاطع بالوسوم وعدّل بيانات الألبومات وأنشئ قوائم تشغيل.","وازن مستوى الصوت عبر ReplayGain وحوّل الملفات بمرمّزات تضبطها على ويندوز."]
  },
  "MusicBee": {
    en: ["Scan music folders and organize tracks by artist, album or genre.","Build playlists from rules, edit tags in batches and fetch missing album covers."],
    ar: ["افحص مجلدات الموسيقى ورتّب المقاطع حسب الفنان أو الألبوم أو النوع.","أنشئ قوائم تشغيل بشروط وعدّل الوسوم دفعة واحدة واجلب الأغلفة الناقصة."]
  },
  "AIMP": {
    en: ["Open local files and internet radio streams in separate playlists.","Adjust the equalizer, edit track tags and schedule playback to stop with a sleep timer."],
    ar: ["افتح الملفات المحلية وبث الراديو في قوائم تشغيل منفصلة.","اضبط معادل الصوت وعدّل وسوم المقاطع وجدول توقف التشغيل بمؤقت النوم."]
  },
  "Strawberry": {
    en: ["Index music folders, edit album tags and manage cover art.","Build playlists from your library and listen to internet radio or a configured Subsonic server."],
    ar: ["افهرس مجلدات الموسيقى وعدّل وسوم الألبومات وأدر أغلفتها.","أنشئ قوائم من مكتبتك واستمع إلى راديو الإنترنت أو خادم Subsonic مضبوط مسبقًا."]
  },
  "PicView": {
    en: ["Browse a folder or comic archive with keyboard shortcuts and zoom into image details.","Inspect image metadata, rotate a photo or crop it before saving a copy."],
    ar: ["تصفّح مجلدًا أو أرشيف قصص مصوّرة بالاختصارات وكبّر تفاصيل الصورة.","افحص بيانات الصورة ودوّرها أو قصّها قبل حفظ نسخة."]
  },
  "nomacs": {
    en: ["Inspect EXIF metadata, browse thumbnails and adjust brightness or contrast.","Open related images in separate windows and link their zoom levels to compare fine details."],
    ar: ["افحص بيانات EXIF وتصفّح المصغرات واضبط السطوع أو التباين.","افتح الصور في نوافذ منفصلة واربط مستويات التكبير لمقارنة التفاصيل الدقيقة."]
  },
  "Paperless-ngx": {
    en: ["Import scans from a watched folder and run OCR to make their contents searchable.","Assign correspondents, tags and document types, then filter invoices by sender and date."],
    ar: ["استورد المستندات من مجلد مراقب وتعرّف على نصوصها لتتمكن من البحث داخلها.","صنّف المستندات بالجهة والوسوم والنوع ثم رشّح الفواتير حسب المرسل والتاريخ."]
  },
  "NAPS2": {
    en: ["Save scanner profiles for different resolutions, paper sizes and duplex settings on supported devices.","Rotate, crop and reorder scanned pages before exporting an image or searchable PDF."],
    ar: ["احفظ ملفات إعداد للدقة وحجم الورق والمسح على الوجهين في الأجهزة المدعومة.","دوّر الصفحات الممسوحة واقصصها ورتّبها قبل تصدير صورة أو ملف PDF قابل للبحث."]
  }
};
