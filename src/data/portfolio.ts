import {linkedin} from './career';
export const categories = [
  {id:'hardware',fa:'محصول، الکترونیک و فریمور',en:'Product, electronics & firmware'},
  {id:'software',fa:'نرم‌افزار و اتصال دستگاه',en:'Software & device integration'},
  {id:'business',fa:'سیستم‌های سازمانی و عملیات',en:'Business systems & operations'},
  {id:'labs',fa:'شبیه‌سازی و ابزارهای مهندسی',en:'Simulation & engineering tools'},
  {id:'data',fa:'داده، بازاریابی و رشد',en:'Data, marketing & growth'},
  {id:'training',fa:'آموزش و انتقال دانش',en:'Training & knowledge transfer'},
];
type Copy={title:string;summary:string;context:string;role:string;scope:string[];result:string;status:string};
export type Project={slug:string;category:string;tags:string[];fa:Copy;en:Copy;publicUrl?:string;linkedin?:boolean;image?:string;imageCaption?:{fa:string;en:string}};
export const projects:Project[] = [
  {
  "slug": "scale-product-design",
  "category": "hardware",
  "tags": [
    "Product Management",
    "Project Management",
    "R&D",
    "Test Engineering",
    "Manufacturing"
  ],
  "linkedin": true,
  "fa": {
    "title": "طراحی، توسعه و ساخت محصولات ترازو",
    "summary": "مدیریت چرخه توسعه پنج نمونه محصول صنعتی توزین صدر، از تحقیقات بازار و تعریف نیاز تا طراحی، مهندسی، مکانیزاسیون آزمون و تولید انبوه.",
    "context": "توسعه ترازوی فروشگاهی نیازمند شناخت دقیق نوع صنف، شیوه استفاده مشتری، قابلیت‌های محصولات رقیب، محدودیت‌های مهندسی و امکان تولید است. در توزین صدر، تعریف محصول را از نیاز واقعی بازار شروع کردم و مسیر توسعه را با همکاری تیم تحقیق و توسعه و متخصصان داخلی و بیرونی دنبال کردم.",
    "role": "مدیریت محصول و پروژه، انجام مستقیم نیازسنجی و بنچمارک، تعریف قابلیت‌ها و منطق عملکرد نرم‌افزار، هماهنگی با طراح محصول، قالب‌ساز و تیم تحقیق و توسعه، طراحی برخی بردها و توسعه بخش‌هایی از فریمور و ابزارهای آزمون، طراحی ایستگاه و دستورالعمل تولید و آموزش کارکنان. طراحی و ساخت محصول حاصل کار مشترک متخصصان و تیم تولید است؛ مسئولیت هر بخش را متناسب با نقش واقعی‌ام بیان می‌کنم.",
    "scope": [
      "تحقیق بازار، شناخت اصناف و مستندسازی نیازمندی‌ها؛ بنچمارک سخت‌افزار و نرم‌افزار رقبا",
      "تعریف امکانات و جریان عملکرد محصول؛ همکاری با طراح صنعتی و قالب‌ساز برای طراحی، ساخت و اصلاح نمونه‌ها",
      "همکاری با تیم تحقیق و توسعه در توسعه الکترونیک و فریمور؛ طراحی مستقیم برخی PCBها و بخش‌های نرم‌افزاری",
      "توسعه نرم‌افزارهای آزمون شبکه، کارتخوان و بارکدخوان و مکانیزاسیون آزمون‌های تولید",
      "طراحی ایستگاه‌های تولید، تدوین دستورالعمل‌ها، آموزش کارکنان و انتقال به تولید انبوه"
    ],
    "result": "پنج مدل Vista 70 Plus، LSG 19، T Plus، LSG 24D و Kara 2000 نمونه‌هایی از محصولات واقعی توزین صدر هستند که این مسیر توسعه و تولید را طی کرده‌اند. فرایند آزمون عملکردهای یادشده با ابزارهای نرم‌افزاری مکانیزه شده و روش انجام تولید به کارکنان منتقل شده است.",
    "status": "محصولات واقعی؛ توسعه و انتقال به تولید انبوه"
  },
  "en": {
    "title": "Scale product design, development & manufacturing",
    "summary": "Managing the development lifecycle of five Tozin Sadr industrial product examples, from market research and requirements to engineering, test automation and mass production.",
    "context": "Retail scale development requires an understanding of customer segments, usage, competing products, engineering constraints and manufacturability. At Tozin Sadr, I began with actual market needs and worked through delivery with the R&D team and internal and external specialists.",
    "role": "Product and project management, hands-on market research and benchmarking, defining capabilities and software behavior, coordination with product designers, mold makers and R&D, designing selected PCBs and implementing parts of firmware and test tools, production-station design, work instructions and staff training. Product development and manufacturing were collaborative efforts; my responsibilities are distinguished from the contributions of the wider team.",
    "scope": [
      "Market research, customer segments and documented requirements; competitor hardware and software benchmarking",
      "Product capabilities and behavior; collaboration with industrial designers and mold makers on design, tooling and prototype iteration",
      "Electronics and firmware development with R&D; hands-on design of selected PCBs and software components",
      "Dedicated network, payment terminal and barcode reader test software and mechanized production testing",
      "Production-station design, work instructions, operator training and transition to mass production"
    ],
    "result": "Vista 70 Plus, LSG 19, T Plus, LSG 24D and Kara 2000 are five actual Tozin Sadr products that went through this development and manufacturing lifecycle. The described functional tests were mechanized with software tools, and production methods were transferred to staff.",
    "status": "Actual products; development and transition to mass production"
  }
},
  {slug:'electronics-firmware',category:'hardware',tags:['PCB','Microcontrollers','Embedded Software'],linkedin:true,
    fa:{title:'طراحی برد الکترونیکی و برنامه‌نویسی دستگاه',summary:'طراحی PCB و برنامه‌نویسی میکروکنترلر برای محصولات توزین صدر.',context:'قابلیت‌های محصول باید در سخت‌افزار و برنامهٔ دستگاه به رفتاری قابل استفاده و قابل پشتیبانی تبدیل شوند.',role:'طراحی بردهای مدار چاپی و برنامه‌نویسی میکروکنترلر در فعالیت‌های تحقیق و توسعه.',scope:['طراحی و توسعهٔ برد الکترونیکی محصول','برنامه‌نویسی میکروکنترلر و نرم‌افزار تعبیه‌شده','بهبود قابلیت‌های محصولات و هماهنگی ارتباط دستگاه با نرم‌افزار'],result:'تجربهٔ مهندسی در هر دو سمت سخت‌افزار و نرم‌افزار دستگاه؛ مبنایی برای حل مسئله در سطح کل محصول.',status:'تجربهٔ مهندسی محصول'},
    en:{title:'PCB design & embedded programming',summary:'Printed circuit board design and microcontroller programming for Tozin Sadr products.',context:'Product capabilities need to become usable, supportable behavior in both the electronic hardware and device software.',role:'PCB design and microcontroller programming within the R&D function.',scope:['Product electronic board design and development','Microcontroller and embedded software programming','Product capability improvements and coordination with application software'],result:'Hands-on experience on both sides of the hardware/software boundary, supporting problem-solving across the complete product.',status:'Product engineering experience'}},
  {slug:'sadr-scales',category:'software',tags:['C# / .NET','SQL Server','Networked Devices'],linkedin:true,
    fa:{title:'Sadr Scales؛ مدیریت شبکهٔ ترازو',summary:'نرم‌افزار مرکزی برای ارتباط، مدیریت کالا و دریافت فروش از ترازوهای شبکه‌ای.',context:'فروشگاه باید بتواند اطلاعات و تنظیمات ترازوها را هماهنگ نگه دارد و دادهٔ فروش را به سیستم مدیریتی خود برساند.',role:'در همکاری با تیم توزین صدر، مدیریت محصول و پروژه، تحلیل نیازمندی‌ها، طراحی، مشارکت مستقیم در توسعه و هدایت فنی را بر عهده داشتم.',scope:['مدیریت متمرکز چند ترازو و انتقال اطلاعات کالا','دریافت و پیگیری اطلاعات فروش و گزارش‌های عملیاتی','ارتباط شبکه‌ای، یکپارچه‌سازی و توجه به نصب و پشتیبانی'],result:'یک محصول نرم‌افزاری در کنار سخت‌افزار توزین که پیوند دستگاه، داده و عملیات فروشگاه را پوشش می‌دهد.',status:'محصول نرم‌افزاری'},
    en:{title:'Sadr Scales — networked scale management',summary:'Centralized software for scale communication, catalog management and sales collection.',context:'Retail operations need consistent scale data and settings, with sales information reaching their management systems.',role:'Working with the Tozin Sadr team, I managed the product and project, analyzed requirements, designed and directly contributed to development, and provided technical direction.',scope:['Central multi-scale management and catalog transfer','Sales collection, follow-up and operational reporting','Network connectivity, integration, installation and support considerations'],result:'A software product alongside weighing hardware, connecting devices, data and store operations.',status:'Software product'}},
  {slug:'sadr-pos-scale-sdk',category:'software',tags:['SDK','Windows / Web','Device Runtime'],publicUrl:'https://github.com/BehzadErfanian/SadrPosScaleSDK',image:'/assets/sdk-floating-display.png',imageCaption:{fa:'تصویر واقعی نمایشگر وزن در راهنمای عمومی SDK نسخهٔ ۰٫۱٫۵؛ ظاهر نسخه‌های جدید ممکن است متفاوت باشد.',en:'Actual weight display from the public SDK 0.1.5 guide; newer versions may look different.'},
    fa:{
  "title": "SADR POS Scale SDK و Runtime توسعه‌دهندگان",
  "summary": "بسته عمومی توسعه‌دهندگان برای اتصال برنامه‌های ویندوزی و وب به ترازوهای صدر، بدون پیاده‌سازی مجدد پروتکل دستگاه.",
  "context": "تفاوت مدل‌ها و ارتباط سریال نباید برای هر توسعه‌دهنده نرم‌افزار فروش به مسئله‌ای مستقل تبدیل شود.",
  "role": "طراحی و توسعه مسیر یکپارچه‌سازی، قراردادهای SDK و API محلی، نمونه‌ها، مستندات و بسته‌بندی Runtime در مجموعه محصولات صدر.",
  "scope": [
    "کتابخانه DLL و بسته NuGet برای برنامه‌های .NET قدیمی و جدید و نمونه‌های WinForms، WPF/Console و VB.NET",
    "API محلی HTTP برای برنامه‌های وب و سایر زبان‌ها، همراه با نمونه JavaScript و نمونه آزمایشی Delphi",
    "Runtime چندمدلی مستقل مبتنی بر .NET 10 با مالکیت انحصاری ارتباط سریال و امکان استفاده چند برنامه از وزن",
    "دریافت وزن تازه و معتبر، نمایشگر شناور و فرمان‌های صفر و پارسنگ در مدل‌های پشتیبانی‌کننده",
    "مستندات فارسی و انگلیسی نصب، مرجع API، مدل‌ها، محدودیت‌ها، عیب‌یابی و شرایط ارزیابی",
    "جداسازی نسخه SDK ثابت از نصاب Runtime؛ کنترل صحت فایل‌های انتشار"
  ],
  "result": "Runtime چندمدلی 0.2.9 در ۱ دسامبر ۲۰۲۶ برای ارزیابی فنی منتشر شده است و SDK 0.1.5 جداگانه ارائه می‌شود. قابلیت فرمان‌ها و تشخیص علامت وزن به مدل و فریمور وابسته است؛ مستند رسمی مرجع محدودیت‌هاست. این Preview مجوز استقرار عملیاتی نیست.",
  "status": "SDK عمومی؛ Runtime Preview برای ارزیابی"
},
    en:{
  "title": "SADR POS Scale SDK & developer runtime",
  "summary": "Public developer toolkit connecting Windows and web applications to Sadr scales without implementing device protocols.",
  "context": "Model differences and serial communication should not become a separate engineering problem for every retail application developer.",
  "role": "Developing the integration surface, SDK and local API contracts, samples, documentation and runtime packaging within the Sadr product ecosystem.",
  "scope": [
    "DLL and NuGet for legacy and modern .NET applications; WinForms, WPF/Console and VB.NET integration paths",
    "Local HTTP API for web and other languages, with JavaScript and experimental Delphi samples",
    "Independent .NET 10 multi-model runtime with exclusive serial ownership and shared weight access",
    "Fresh valid measurements, floating weight display and zero/tare commands on supported models",
    "Persian and English installation, API, model limitations, troubleshooting and evaluation guides",
    "Separately versioned SDK and runtime installer, with published file integrity checks"
  ],
  "result": "Multi-model runtime 0.2.9 was published for technical evaluation on December 1, 2026; SDK 0.1.5 is distributed separately. Commands and signed-weight behavior depend on model and firmware; consult official limitations. This preview does not authorize production deployment.",
  "status": "Public SDK; evaluation runtime preview"
}},
  {slug:'sadr-pos-scale',category:'software',tags:['.NET','WPF','Serial Connectivity'],
    fa:{
  "title": "SadrPosScale؛ نرم‌افزار ارتباط با ترازو و Runtime ویندوز",
  "summary": "نرم‌افزار C# و .NET 10 برای دریافت وزن زنده و مدیریت ارتباط با مدل‌های مختلف ترازوهای صدر.",
  "context": "نرم‌افزار فروشگاهی به یک مسیر مشترک برای دریافت وزن معتبر و ارتباط پایدار با دستگاه‌های متفاوت نیاز دارد، بدون اینکه مدیریت ارتباط در هر نرم‌افزار دوباره توسعه داده شود.",
  "role": "طراحی و توسعه کتابخانه ارتباطی، برنامه WPF و معماری Runtime مستقل ویندوز، همراه با آزمون رفتار دستگاه‌های واقعی.",
  "scope": [
    "تفکیک لایه ارتباط دستگاه از رابط کاربری و برنامه‌های مصرف‌کننده وزن",
    "پشتیبانی چندمدلی و تبدیل داده‌های متفاوت دستگاه‌ها به خروجی مشترک وزن و وضعیت ارتباط",
    "فرمان‌های روزمره متناسب با امکانات هر مدل؛ تشخیص وزن معتبر و پایداری",
    "معماری سرویس مستقل، مدیریت پورت مشترک، نمایشگر وزن شناور و بازیابی سرویس پس از خطا",
    "تفکیک ابزارهای فنی داخلی از قابلیت‌های عمومی توسعه‌دهندگان؛ آماده‌سازی بسته‌های نصب و آزمون سازگاری"
  ],
  "result": "نسل جدید Runtime در قالب SDK عمومی برای ارزیابی فنی ارائه شده است؛ آزمون‌های بلندمدت و پذیرش عملیاتی کامل همه مدل‌ها همچنان باید جداگانه انجام شوند.",
  "status": "توسعه چندمدلی؛ ارزیابی فنی"
},
    en:{
  "title": "SadrPosScale — device connectivity & Windows runtime",
  "summary": "C# and .NET 10 software for live weight and connectivity across Sadr scale models.",
  "context": "Retail applications need a consistent path to valid measurements and reliable communication across devices without reimplementing transport management.",
  "role": "Designing and developing the connectivity library, WPF application and independent Windows runtime architecture, with physical device testing.",
  "scope": [
    "Separating device communication from user interfaces and weight-consuming applications",
    "Multi-model adapters normalizing different device data into a shared measurement and connection state",
    "Everyday commands according to model capabilities; valid-weight and stability detection",
    "Independent service architecture, shared port ownership, floating weight display and service recovery",
    "Separation of internal maintenance from public developer capabilities; installer preparation and compatibility testing"
  ],
  "result": "The new runtime is available for technical evaluation through the public SDK. Long-duration tests and full operational acceptance across models remain separate gates.",
  "status": "Multi-model development; technical evaluation"
}},
  {slug:'sadr-scales-integration',category:'software',tags:['POS / ERP','C# SDK','SQL'],publicUrl:'https://github.com/BehzadErfanian/SadrScales-Integration',
    fa:{
  "title": "Sadr Scales Integration؛ یکپارچه‌سازی POS، ERP و حسابداری",
  "summary": "SDK و قرارداد عمومی SQL برای تبادل کالا، اطلاعات ترازو و فروش میان نرم‌افزارهای فروشگاهی و Sadr Scales.",
  "context": "نرم‌افزارهای حسابداری و فروش باید بتوانند اطلاعات را بدون نیاز به شناخت پروتکل اختصاصی ترازو مبادله کنند و پس از خطا از ثبت تکراری یا ازدست‌رفتن فروش جلوگیری کنند.",
  "role": "توسعه و نگهداری مجموعه یکپارچه‌سازی به همراه توزین صدر، شامل SDK، قرارداد داده، نمونه اجرایی و مستندات توسعه‌دهندگان.",
  "scope": [
    "ثبت و تبادل فروشگاه، گروه کالا و کالا از طریق SDK یا قرارداد SQL مستند",
    "دامنه توسعه‌یافته شامل وضعیت ترازو، تخصیص گروه، نگاشت کالا، کلید سریع و درخواست ارسال مجدد",
    "خواندن افزایشی فروش، جست‌وجوی فاکتور، گزارش‌ها و تأیید صریح دریافت پس از ثبت موفق در مقصد",
    "طراحی سازوکار بازیابی و پردازش تکرارپذیر بدون تأیید خودکار در زمان خواندن فاکتور",
    "SDK مبتنی بر netstandard2.0 و نمونه C# و SQL برای محیط‌های قدیمی و جدید .NET"
  ],
  "result": "ریپوی عمومی نسخه پایدار 1.0.0 و دامنه تکمیلی Vendor-Ready 1.1.0 را مستند می‌کند. پوشش قابلیت‌ها و سازگاری نسخه‌ها باید مطابق قرارداد عمومی و نسخه قابل انتشار بررسی شود؛ همه قابلیت‌های توسعه‌ای به معنی انتشار پایدار نیستند.",
  "status": "SDK و مستندات عمومی"
},
    en:{
  "title": "Sadr Scales Integration — POS, ERP & accounting connectivity",
  "summary": "Public SDK and documented SQL contract for catalog, scale and sales exchange with Sadr Scales.",
  "context": "Accounting and retail applications need data exchange without proprietary scale protocols, including recovery without duplicate or lost sales.",
  "role": "Developing and maintaining the integration toolkit with Tozin Sadr, including SDK, data contracts, executable samples and developer documentation.",
  "scope": [
    "Store, item-group and item exchange through the SDK or documented SQL",
    "Expanded scope covering scale status, assignments, item mappings, hotkeys and resend requests",
    "Incremental sales feed, invoice lookup, reporting and explicit acknowledgment after successful destination persistence",
    "Recoverable, repeatable processing without automatic acknowledgment on invoice lookup",
    "netstandard2.0 SDK with C# and SQL examples for legacy and modern .NET"
  ],
  "result": "The public repository documents stable 1.0.0 and the expanded Vendor-Ready 1.1.0 scope. Check the published contract and compatible versions; implemented expansion is not automatically a stable release.",
  "status": "Public SDK & documentation"
}},
  {
  "slug": "sadr-costing",
  "category": "business",
  "tags": [
    "Custom Software",
    "C# / .NET",
    "SQL Server",
    "Sepidar Integration",
    "Product Costing",
    "BOM"
  ],
  "fa": {
    "title": "SadrCosting؛ محاسبه بهای تمام‌شده و قیمت‌گذاری",
    "summary": "نرم‌افزار اختصاصی توزین صدر برای محاسبه بهای تمام‌شده محصولات، مدیریت مبانی قیمت، قیمت‌گذاری قطعات خدماتی و گزارش‌های مدیریتی، متصل به سپیدار.",
    "context": "تغییر قیمت مواد اولیه، نرخ ارز و ساختار چندسطحی محصولات، بازنگری بهای تمام‌شده و قیمت فروش را دشوار می‌کند. نیاز شرکت، محاسباتی متناسب با قواعد هزینه و قیمت‌گذاری خودش بود که اطلاعات کالا، فرمول ساخت و خریدهای ثبت‌شده در سپیدار را بدون ورود مجدد داده به کار گیرد. این برنامه مکمل سیستم مالی است، نه جایگزین آن.",
    "role": "تحلیل نیازهای مالی و تولید، طراحی قواعد محاسباتی و توسعه نرم‌افزار اختصاصی با C# و .NET، WinForms و SQL Server؛ اتصال مستقیم فقط‌خواندنی به داده‌های سپیدار و نگهداری اطلاعات تکمیلی در پایگاه داده مستقل برنامه.",
    "scope": [
      "مبانی قیمت مواد اولیه: خواندن کالاها، فرمول‌های تولید و آخرین قیمت و تاریخ خرید از سپیدار؛ ثبت استعلام ریالی یا دلاری، انتخاب مبنای قیمت و حفظ سابقه اصلاحات و منبع قیمت.",
      "مدیریت قیمت و نرخ ارز: محاسبه ریالی اقلام دلاری با نرخ ارز انتخابی، بررسی قدمت قیمت ریالی، نمایش اقلام نیازمند بازنگری و هشدار برای اطلاعات ناقص.",
      "محاسبه چندسطحی BOM: انتخاب نسخه فرمول ساخت، تفکیک اقلام خریدنی و نیمه‌ساخته، بازکردن بازگشتی ساختار محصول و احتساب هزینه مونتاژ نیمه‌ساخته‌ها.",
      "بهای تمام‌شده و قیمت فروش: محاسبه هزینه مواد، سربار تولید، مالیات، سود و حداقل قیمت فروش بر اساس پارامترهای تعیین‌شده؛ نمایش وضعیت کامل بودن محاسبه بدون پنهان کردن هشدارها.",
      "سابقه و تحلیل تغییر قیمت: ثبت تغییرات قیمت فروش مرجع و حداقل فروش، جلوگیری از ثبت رویدادهای تکراری و نمودار روند قیمت به تفکیک سال شمسی.",
      "قیمت‌گذاری قطعات خدماتی: دسته‌بندی قطعات، تعیین حاشیه سود گروهی یا اختصاصی، قیمت نماینده و مصرف‌کننده و شناسایی محصولات مصرف‌کننده هر قطعه.",
      "گزارش مدیریتی: خروجی Excel تفصیلی بهای تمام‌شده و گزارش قطعات خدماتی بدون اطلاعات هزینه داخلی؛ PDF مدیریتی شامل قیمت فعلی، حداقل فروش و شرایط فروش اعتباری.",
      "دسترسی آنلاین و آفلاین: نقش‌های مدیر سیستم، ویرایشگر و مشاهده‌گر، گزارش‌گیری متناسب با سطح دسترسی و نسخه پشتیبان رمزنگاری‌شده برای مشاهده و گزارش‌گیری آفلاین بر مبنای داده ثبت‌شده."
    ],
    "result": "محاسبات اختصاصی مالی و تولیدی شرکت در یک ابزار متمرکز انجام می‌شوند و از داده‌های مرجع سپیدار استفاده می‌کنند، بدون تغییر اطلاعات مالی آن. نسخه عملیاتی پیشین نصب و تأیید شده و اصلاحات اخیر نیز در استفاده عملی بررسی شده‌اند. ساخت و اعتبارسنجی نهایی نصاب نسخه جدید در مستندات پروژه هنوز ثبت نشده است.",
    "status": "ابزار داخلی عملیاتی؛ توسعه و بهبود مستمر"
  },
  "en": {
    "title": "SadrCosting — product costing & pricing",
    "summary": "A bespoke Tozin Sadr application for product costing, price-source management, service-parts pricing and management reporting, integrated with Sepidar.",
    "context": "Changing material prices, exchange rates and multi-level product structures make cost and selling-price reviews difficult. The business needed calculations tailored to its own costing and pricing rules, reusing item, production formula and purchasing records from Sepidar without duplicate data entry. The application complements rather than replaces accounting software.",
    "role": "Analyzing finance and manufacturing requirements, designing calculation rules and developing a custom C#/.NET WinForms and SQL Server application; direct read-only access to Sepidar data with supplementary records stored in an independent application database.",
    "scope": [
      "Material price sources: read items, production formulas and latest purchase prices/dates from Sepidar; record local-currency or USD quotations and retain price sources and correction history.",
      "Price and currency management: convert USD prices using the selected exchange rate, assess the age of local-currency prices, flag review-required items and incomplete data.",
      "Multi-level BOM costing: choose formula versions, distinguish purchased and semi-finished items, recursively expand product structures and include semi-finished assembly costs.",
      "Product cost and selling prices: calculate material cost, production overhead, tax, margin and minimum selling price using defined parameters; expose calculation completeness and warnings.",
      "Price history and trends: record changes to reference selling prices and minimum prices, avoid duplicate events, and display historical trends by Persian calendar year.",
      "Service-parts pricing: categorize parts, define group or item-specific margins, calculate dealer and consumer prices and identify products using each part.",
      "Management reporting: detailed Excel product costing and service-parts exports without internal cost information; management PDFs comparing current prices, minimum prices and credit-sale terms.",
      "Online and offline access: administrator, editor and viewer roles; access-controlled reporting and encrypted offline snapshots for viewing and reporting against captured data."
    ],
    "result": "Company-specific finance and manufacturing calculations are brought into a common tool that reuses Sepidar reference data without modifying its accounting records. An earlier operational version was installed and accepted, and recent changes have been reviewed in practical use. Final installer build and validation for the newer version have not yet been recorded in the project documentation.",
    "status": "Operational internal tool; ongoing improvement"
  }
},
  {
  "slug": "sadr-production",
  "category": "business",
  "tags": [
    "Custom Software",
    "C# / .NET",
    "SQL Server",
    "MRP",
    "Procurement",
    "Quality Management",
    "Sepidar Integration"
  ],
  "fa": {
    "title": "SadrProduction؛ برنامه‌ریزی تولید، تأمین و کنترل کیفیت",
    "summary": "نرم‌افزار اختصاصی توزین صدر برای تبدیل برنامه تولید به نیاز مواد، مدیریت کسری، تأمین و خرید، کنترل کیفیت ورودی و پیگیری سفارش‌ها، با اتصال مستقیم به سپیدار.",
    "context": "برنامه‌ریزی تولید به اطلاعات دقیق فرمول ساخت، موجودی و کسری قطعات نیاز دارد. علاوه بر این، تأمین مواد، استعلام و تأیید خرید، زمان تحویل، کنترل کیفیت و پیگیری اقلام مردود باید به نیاز اولیه تولید مرتبط بمانند. این نرم‌افزار برای پوشش نیازهای عملیاتی اختصاصی شرکت در کنار سپیدار طراحی شده است.",
    "role": "تحلیل فرایندهای تولید، تأمین و کیفیت، طراحی منطق برنامه‌ریزی و گردش کار و توسعه نرم‌افزار اختصاصی C# و .NET با WinForms و SQL Server؛ خواندن مستقیم داده‌های مرجع سپیدار به صورت فقط‌خواندنی و ثبت اطلاعات عملیاتی در پایگاه داده مستقل.",
    "scope": [
      "برنامه‌ریزی تولید و MRP: ثبت دوره برنامه، محصولات و تعداد، انتخاب نسخه فرمول ساخت و انبارهای مبنا و محاسبه نیاز ناخالص مواد و کسری خالص.",
      "محاسبات BOM: بازکردن ساختار چندسطحی، لحاظ مقدار خروجی فرمول، تجمیع قطعات مشترک و استفاده از موجودی نیمه‌ساخته پیش از محاسبه کسری اجزای آن؛ ثبت هشدار و سابقه هر محاسبه.",
      "برنامه‌ریزی تأمین: تبدیل کسری‌ها و درخواست‌های خرید به تقاضای تأمین، بررسی نقطه سفارش و نیاز قطعات خدماتی، لحاظ سفارش‌های باز و ثبت تاریخ نیاز و اولویت.",
      "مدیریت خرید و پیمانکاران: استعلام، مقایسه پیشنهادها، تأیید نیاز و شرایط نهایی خرید در دو مرحله، ثبت سفارش، پیگیری پرداخت و مستندات مالی، تاریخ تحویل و دریافت جزئی یا کامل.",
      "مهندسی مواد اولیه و RFQ: تعریف مشخصات فنی و نسخه‌های تأییدشده مواد، بسته استعلام ویژه تأمین‌کننده، الزامات کیفیت، پیوست‌ها و مدیریت مغایرت پیشنهادها با مشخصات.",
      "کنترل کیفیت تأمین: پیگیری نمونه، ارزیابی و کنترل کیفیت ورودی، ثبت عدم انطباق، قرنطینه، تعیین تکلیف اقلام مردود و بازگشت کسری به مسیر تأمین جبرانی.",
      "پیگیری اولویت و ریسک تولید: انتقال تاریخ نیاز، فوریت و تعهد مشتری در گردش تأمین و جایگزینی قطعات مردود؛ حفظ سابقه ارتباط با تقاضای اولیه.",
      "دانش کیفیت و تحلیل مدیریتی: ثبت عیوب تکرارشونده و اقدام اصلاحی، پیگیری تغییرات مهندسی و شاخص‌های کیفیت و موعد تحویل تأمین‌کنندگان؛ تصمیم نهایی خرید با مدیر است.",
      "گزارش‌ها و سوابق: گزارش کسری مواد و آخرین خرید، خروجی Excel، داشبورد مدیریتی، کارتابل‌های نقش‌محور و تاریخچه برنامه‌ها، سفارش‌ها و دریافت‌ها."
    ],
    "result": "هسته برنامه‌ریزی مواد با داده واقعی شرکت اجرا و آزمایش شده است. ماژول‌های توسعه‌یافته تأمین، مهندسی مواد اولیه و کیفیت در سورس پیاده‌سازی شده‌اند؛ پذیرش یکپارچه نهایی در محیط شرکت هنوز در مستندات پروژه تأیید نشده است. زمان‌بندی ظرفیت و نفرساعت، دستور تولید و ثبت پیشرفت روزانه در مسیر توسعه آینده قرار دارند و به عنوان قابلیت عملیاتی فعلی معرفی نمی‌شوند.",
    "status": "هسته برنامه‌ریزی آزموده‌شده؛ ماژول‌های تکمیلی در اعتبارسنجی"
  },
  "en": {
    "title": "SadrProduction — production planning, procurement & quality control",
    "summary": "A bespoke Tozin Sadr application connecting production plans to material requirements, shortages, procurement, incoming quality control and order follow-up through direct Sepidar integration.",
    "context": "Production planning requires accurate formulas, inventory and component shortage information. Material sourcing, quotation and purchase approval, delivery dates, quality checks and rejected-item follow-up must remain linked to the original production demand. The application addresses company-specific operational needs alongside Sepidar.",
    "role": "Analyzing manufacturing, procurement and quality processes, designing planning logic and workflows, and developing custom C#/.NET WinForms and SQL Server software; direct read-only access to Sepidar reference data and independent storage for operational records.",
    "scope": [
      "Production planning and MRP: define plan periods, products and quantities, select formula versions and warehouses, and calculate gross material requirements and net shortages.",
      "BOM calculations: recursively expand multi-level structures, normalize formula output quantities, aggregate common parts and consume available intermediate stock before exploding its shortage; preserve warnings and calculation history.",
      "Supply planning: convert shortages and purchase requests into supply demand, examine reorder points and service-parts needs, account for open orders, and capture required dates and priorities.",
      "Purchasing and contractors: manage quotations and comparisons, two-stage demand and final purchase approval, orders, payment follow-up and financial evidence, delivery dates and partial or complete receipts.",
      "Raw-material engineering and RFQs: define technical specifications and approved revisions, supplier-specific RFQ packages, quality requirements, attachments and quotation deviations.",
      "Supply quality control: sample follow-up and evaluation, incoming inspections, nonconformance records, quarantine, rejected-material disposition and replacement demand.",
      "Production priorities and risk: carry required dates, urgency and customer commitments through sourcing and replacement workflows; maintain traceability to original demand.",
      "Quality knowledge and management analytics: record recurring defects and corrective actions, track engineering changes and supplier quality and delivery indicators; final purchasing decisions remain with management.",
      "Reporting and history: shortage and latest purchase reports, Excel exports, management dashboards, role-based worklists and historical plans, orders and receipts."
    ],
    "result": "The material-planning core has been exercised with actual company data. Expanded procurement, raw-material engineering and quality modules are implemented in source; final integrated acceptance in the company environment is not yet confirmed in the project documentation. Capacity and labor-hour scheduling, production orders and daily execution tracking remain future development, not claimed as current operational features.",
    "status": "Planning core exercised; expanded modules undergoing validation"
  }
},
  {slug:'sadr-retail-platform',category:'business',tags:['Touch-first','WPF','Retail Product'],
    fa:{
  "title": "Sadr Retail Platform؛ پلتفرم فروش و ترازوی لمسی",
  "summary": "توسعه پلتفرم فروش لمسی مبتنی بر .NET 10، WPF و SQLite با منطق فروش، توزین، چاپ و مدیریت کالا.",
  "context": "یک ترازوی لمسی فروشگاهی باید تجربه کاربری سریع، تجهیزات جانبی، ثبت صحیح فروش و داده‌های محلی را در یک محصول منسجم ترکیب کند.",
  "role": "تعریف نیازمندی‌ها و طراحی معماری و منطق محصول، توسعه نرم‌افزار فروشگاهی و ارتباط با تجهیزات.",
  "scope": [
    "رابط فروش Touch-first، کلیدهای سریع تصویری، کالا و گروه، تغییر قیمت و کاتالوگ قابل انتقال",
    "فروش وزنی، تعدادی و دستی؛ سبدهای مشتری، پارسنگ و قطعه‌شمار",
    "ثبت فاکتور، مرجوعی، اصلاحات قابل ردیابی، کاربران و شیفت‌ها، خرید و موجودی اختیاری و گزارش‌های فروش",
    "طراح رسید و لیبل، قالب‌های چاپ و داده‌های هویت فروشگاه",
    "ارتباط برد توزین و توسعه مدیریت پرداخت نقدی و ترکیبی؛ تفکیک نتیجه معتبر بانکی از ارسال مبلغ",
    "پایه همگام‌سازی کالا و فروش با Sadr Scales در سمت Retail، با صف محلی و بازیابی خطا"
  ],
  "result": "بخش‌های یادشده در سورس توسعه یافته‌اند و مسیر ارتباط برد وزن در مستندات آزمون شده است. پذیرش نهایی ویندوز، چاپگر، تراکنش واقعی کارتخوان و یکپارچه‌سازی کامل با سرور مرکزی هنوز برای همه امکانات تأیید نشده است. نسخه Android فعلاً هدف معماری است، نه محصول منتشرشده.",
  "status": "در حال توسعه و اعتبارسنجی"
},
    en:{
  "title": "Sadr Retail Platform — touch scale & checkout",
  "summary": "A .NET 10, WPF and SQLite touch-first retail platform covering sales, weighing, printing and catalog management.",
  "context": "A touch retail scale must combine fast interaction, peripheral hardware, reliable sales records and local data into one product.",
  "role": "Defining product requirements, architecture and business logic, and developing the retail application and device connectivity.",
  "scope": [
    "Touch-first sales, visual hotkeys, catalog and groups, price editing and portable catalog data",
    "Weighted, quantity and manual sales; customer baskets, tare and piece counting",
    "Invoices, returns, auditable corrections, users and shifts, optional purchasing/inventory and sales reports",
    "Receipt and label designer, print templates and store identity",
    "Weighing-board connectivity and cash/mixed-payment development; distinguishing bank confirmation from amount transmission",
    "Retail-side foundation for Sadr Scales catalog/sales synchronization, local queuing and recovery"
  ],
  "result": "These features are developed in source; weighing-board connectivity has documented testing. Final Windows, printer, actual payment-terminal and full central-server integration acceptance is not established for all features. Android remains an architectural target, not a released product.",
  "status": "In development & validation"
}},
  {slug:'sadr-scale-simulator',category:'labs',tags:['Simulation','Digital Twin','QA'],
    fa:{
  "title": "SadrScaleSimulator؛ شبیه‌ساز ترازو و آزمایش بار فروش",
  "summary": "ابزار مهندسی شبیه‌سازی ترازوهای PLUS، T-PLUS و LSG برای آزمون فروش، همگام‌سازی و بازیابی در مقیاس چند دستگاه.",
  "context": "تست حجم زیاد فروش، قطع ارتباط و سناریوهای پیچیده با مجموعه‌ای از دستگاه‌های واقعی دشوار و زمان‌بر است.",
  "role": "طراحی و توسعه شبیه‌سازها، موتور سناریو و ابزارهای تحلیل نتایج برای آزمون نرم‌افزار مدیریت ترازو.",
  "scope": [
    "شبیه‌سازی رفتار خانواده‌های ترازو، داده کالا، کلیدهای سریع و ارتباط با نرم‌افزار مرکزی",
    "تولید فروش آزمایشی آنلاین و آفلاین، تخفیف، مالیات، مرجوعی و فروش دستی",
    "صف پایدار فروش و آزمون قطع ارتباط، راه‌اندازی مجدد و بازیابی",
    "آزمون بار چندترازو، گزارش تفکیکی فاکتور و ترازو، مقایسه جمع‌های مالی و خروجی CSV",
    "سناریوهای خودکار قابل تکرار و آزمایشگاه یکپارچه برای بررسی سازگاری نسخه‌های نرم‌افزار"
  ],
  "result": "نسخه عمومی اولیه برای Sadr Scales 5.5 منتشر شده و توسعه بعدی سناریوهای پیچیده‌تر را پوشش می‌دهد. آخرین ابزار یکپارچه تست بار در مستندات هنوز نیازمند Build و آزمون واقعی است؛ انتشار و قبولی هر نسخه مستقل بررسی می‌شود.",
  "status": "شبیه‌ساز مهندسی؛ توسعه و اعتبارسنجی"
},
    en:{
  "title": "SadrScaleSimulator — scale simulation & sales-load testing",
  "summary": "Engineering simulation of PLUS, T-PLUS and LSG scales for multi-device sales, synchronization and recovery testing.",
  "context": "High sales volumes, disconnections and complex scenarios are difficult and time-consuming to reproduce on physical devices.",
  "role": "Designing and developing simulators, scenario engines and analysis tools for scale-management testing.",
  "scope": [
    "Model-family behavior, catalog, hotkeys and central software communication",
    "Online/offline synthetic sales, discounts, tax, returns and manual sales",
    "Durable sales queues, disconnection, restart and recovery scenarios",
    "Multi-scale load tests, invoice/scale reports, financial-total reconciliation and CSV export",
    "Repeatable automated scenarios and integration labs for version compatibility"
  ],
  "result": "An initial public release targets Sadr Scales 5.5, with subsequent development covering more complex scenarios. The latest unified load tool still requires build and real-environment verification according to documentation; release acceptance is version-specific.",
  "status": "Engineering simulator; development & validation"
}},
  {slug:'sadr-pos-integration-lab',category:'labs',tags:['Integration Testing','POS','Recovery'],
    fa:{
  "title": "Sadr POS Simulator؛ آزمایشگاه یکپارچه‌سازی نرم‌افزار فروشگاهی",
  "summary": "شبیه‌ساز مقصد POS برای آزمون قرارداد SDK، تبادل کالا و ثبت قابل بازیابی فروش در نرم‌افزار مقصد.",
  "context": "ثبت درست فروش فقط به دریافت داده بستگی ندارد؛ ذخیره مقصد، تأیید دریافت و بازیابی بعد از خطا باید در کنار یکدیگر بررسی شوند.",
  "role": "توسعه شبیه‌ساز نرم‌افزار فروشگاهی و آزمایشگاه پذیرش قرارداد یکپارچه‌سازی.",
  "scope": [
    "ورود کالا از Excel، ویرایش و ارسال داده آزمایشی به Sadr Scales",
    "بررسی قرارداد SDK، کالا، فروشگاه، وضعیت ترازو، نگاشت و کلیدهای سریع",
    "آزمون جریان فروش افزایشی، فاکتور، ثبت مقصد و تأیید پس از Commit",
    "آزمون راه‌اندازی مجدد، ثبت تکراری، تکرار دریافت و بازیابی در نقاط خطا",
    "آزمایش مسیر یکپارچه بدون دستگاه فیزیکی با شبیه‌سازهای LSG و T-PLUS"
  ],
  "result": "مستندات پروژه ۳۰ سناریوی پذیرش و آزمون‌های P0/P1 موفق را برای قرارداد مبنای 5.2.1 گزارش می‌کنند. این نتیجه به نسخه‌های بعدی تعمیم داده نمی‌شود و نیازمند آزمون سازگاری جداگانه است.",
  "status": "آزمایشگاه داخلی؛ پذیرش مبنای مستند"
},
    en:{
  "title": "Sadr POS Simulator — POS integration laboratory",
  "summary": "Destination POS simulator for SDK contracts, catalog exchange and recoverable sales persistence.",
  "context": "Correct sales integration depends on destination persistence, acknowledgment and recovery as well as data retrieval.",
  "role": "Developing a retail software simulator and integration-contract acceptance laboratory.",
  "scope": [
    "Excel catalog import, editing and sending test data to Sadr Scales",
    "SDK contract checks, catalog, stores, scale status, mappings and hotkeys",
    "Incremental sales, invoice lookup, destination persistence and post-commit acknowledgment",
    "Restart, duplicate processing, replay and failure-point recovery tests",
    "Hardware-free integration path through LSG and T-PLUS simulators"
  ],
  "result": "Project documentation reports 30 acceptance scenarios and passing P0/P1 gates for the 5.2.1 contract baseline. This evidence does not automatically establish compatibility with later versions.",
  "status": "Internal lab; documented baseline acceptance"
}},
  {slug:'sadr-scale-file-lab',category:'labs',tags:['Data Validation','Engineering Tools','Reports'],
    fa:{
  "title": "SadrScaleFileLab؛ آزمایشگاه داده و اعتبارسنجی فایل ترازو",
  "summary": "ابزار تحقیق و توسعه برای تولید داده آزمایشی، بازرسی و تطبیق سوابق فروش و صف ارسال ترازو.",
  "context": "بررسی صحت ثبت داده و گزارش‌های دستگاه به ابزار تکرارپذیر برای ایجاد نمونه و مقایسه چند منبع نیاز دارد.",
  "role": "توسعه ابزار مهندسی تولید داده، بازرسی فایل، گزارش‌گیری و اعتبارسنجی رفتار داده دستگاه.",
  "scope": [
    "تولید مجموعه‌داده مصنوعی با سناریوهای مختلف فروش و کاربران",
    "بازرسی فایل‌های دستگاه و اعتبارسنجی ساختار و سازگاری نسخه‌ها",
    "تطبیق چندجانبه داده فروش، فاکتور و صف ارسال",
    "بررسی مالیات، تخفیف، مرجوعی، موجودی و گزارش‌های مرتبط",
    "خروجی CSV و گزارش اختلاف‌ها برای عیب‌یابی و آزمون تکرارپذیر"
  ],
  "result": "قابلیت‌های تولید داده و اعتبارسنجی در سورس پیاده‌سازی شده‌اند؛ آزمون نهایی روی ترازو شرط پذیرش نامزد انتشار است. جزئیات فرمت و داده واقعی دستگاه محرمانه‌اند.",
  "status": "آزمایشگاه مهندسی داخلی"
},
    en:{
  "title": "SadrScaleFileLab — scale data & file validation",
  "summary": "R&D tool for synthetic data generation, inspection and cross-validation of sales and device queues.",
  "context": "Reliable device records and reports require repeatable test datasets and comparisons across data sources.",
  "role": "Developing engineering tools for data generation, file inspection, reporting and device-data validation.",
  "scope": [
    "Synthetic datasets covering varied sales and users",
    "Device-file inspection and format/version consistency validation",
    "Cross-validation of sales, invoices and delivery-queue records",
    "Checks for tax, discounts, returns, inventory and associated reports",
    "CSV exports and discrepancy reporting for repeatable diagnosis"
  ],
  "result": "Generation and validation capabilities are implemented in source; final physical scale testing remains a release-candidate gate. Internal formats and actual device data are private.",
  "status": "Internal engineering laboratory"
}},
  {slug:'pos-protocol-lab',category:'labs',tags:['Serial Communication','Device Testing','R&D'],
    fa:{
  "title": "POS Protocol Lab؛ آزمایشگاه ارتباط تجهیزات پرداخت",
  "summary": "ابزار ویندوزی داخلی برای آزمون ارتباط ترازو با کارتخوان بانکی و بررسی سازگاری در تحقیق و توسعه و تولید.",
  "context": "آزمون انتقال مبلغ بین تجهیزات فروشگاهی باید از نتیجه واقعی تراکنش بانکی متمایز باشد و امکان مشاهده و عیب‌یابی ارتباط وجود داشته باشد.",
  "role": "طراحی و توسعه ابزار آزمایش ارتباط سریال و بررسی رفتار دستگاه‌ها برای تیم تحقیق و توسعه و تولید.",
  "scope": [
    "دریافت مبلغ آزمایشی از ترازو و نمایش نتیجه تفسیر داده",
    "ارسال مبلغ آزمایشی به کارتخوان و مشاهده وضعیت ارتباط",
    "پروفایل‌های ارتباطی چند شرکت ارائه‌دهنده خدمات پرداخت؛ ۱۰ پروفایل در مستندات پروژه",
    "ثبت رویداد و مشاهده داده‌های آزمایش برای تشخیص ناسازگاری",
    "اعتبارسنجی نمونه‌های مرجع و تفکیک آزمون ارتباط از تأیید موفقیت بانکی"
  ],
  "result": "ابزار داخلی کمک به آزمون و عیب‌یابی سازگاری است. موفقیت ارسال مبلغ اثبات پرداخت نیست؛ نتیجه واقعی تراکنش به پاسخ معتبر دستگاه و آزمون سخت‌افزار وابسته است. اطلاعات اختصاصی پروتکل‌ها منتشر نمی‌شوند.",
  "status": "آزمایشگاه داخلی تحقیق و توسعه"
},
    en:{
  "title": "POS Protocol Lab — payment-device connectivity laboratory",
  "summary": "Internal Windows tooling for scale-to-payment-terminal connectivity and compatibility testing in R&D and manufacturing.",
  "context": "Amount exchange must be distinguished from actual bank transaction outcomes, with observable diagnostics for communication.",
  "role": "Designing and developing serial connectivity test tooling for R&D and manufacturing teams.",
  "scope": [
    "Receiving a test amount from a scale and displaying decoded values",
    "Sending a test amount to a terminal and observing connectivity",
    "Profiles for multiple payment service providers; ten documented profiles",
    "Event logging and test-data observation for compatibility diagnosis",
    "Reference-vector validation and distinction between connectivity tests and confirmed bank success"
  ],
  "result": "An internal diagnostic and compatibility-testing tool. Sending an amount does not prove payment; actual outcomes require valid device responses and physical testing. Proprietary protocol details are withheld.",
  "status": "Internal R&D laboratory"
}},
  {slug:'sadr-license-manager',category:'software',tags:['Software Licensing','Client SDK','Product Lifecycle'],
    fa:{
  "title": "SadrLicenseManager؛ مدیریت مجوز نرم‌افزار و مشتریان",
  "summary": "ابزار داخلی مدیریت مشتری، صدور مجوز امضاشده و کتابخانه یکپارچه‌سازی مجوز با محصولات نرم‌افزاری صدر.",
  "context": "محصول نرم‌افزاری علاوه بر قابلیت فنی به مدیریت چرخه استفاده، مجوز، مشتری و دسترسی پشتیبانی نیاز دارد.",
  "role": "طراحی و توسعه ابزار مدیریت مجوز و مؤلفه کلاینت قابل استفاده در نرم‌افزارهای صدر.",
  "scope": [
    "مدیریت مشتری و صدور مجوزهای امضاشده",
    "ارزیابی وضعیت مجوز، تاریخ اعتبار، نوع مجوز و ظرفیت تعریف‌شده",
    "SDK کلاینت مبتنی بر netstandard2.0 و راهنمای ادغام با Sadr Scales",
    "کنترل دسترسی ابزارهای پشتیبانی و حفظ وضعیت مجوز در راه‌اندازی مجدد",
    "آزمون‌های یکپارچه برای چرخه مجوز و رفتار هنگام خطا"
  ],
  "result": "نمونه توسعه زیرساخت چرخه عمر محصول نرم‌افزاری؛ قابلیت‌های MVP داخلی مستند شده‌اند. جزئیات مکانیزم‌های دسترسی و امنیت منتشر نمی‌شوند.",
  "status": "ابزار داخلی؛ MVP"
},
    en:{
  "title": "SadrLicenseManager — licensing & customer lifecycle",
  "summary": "Internal customer management, signed entitlement issuance and a reusable licensing client for Sadr software.",
  "context": "Software products need a customer, entitlement and support-access lifecycle alongside functional capabilities.",
  "role": "Designing and developing licensing management and reusable client components.",
  "scope": [
    "Customer management and signed license issuance",
    "Evaluation of validity period, license type, status and defined capacity",
    "netstandard2.0 client SDK and Sadr Scales integration guide",
    "Support-access control and persistence of entitlement state across restart",
    "Integration checks for licensing lifecycle and failure behavior"
  ],
  "result": "An example of product-lifecycle infrastructure with documented internal MVP capabilities. Private access-control and security mechanisms are not published.",
  "status": "Internal tool; MVP"
}},
  {slug:'sadr-scale-manager',category:'software',tags:['Service Architecture','.NET','Multi-client'],
    fa:{
  "title": "SadrScaleManager؛ معماری سرویس‌محور نسل بعدی",
  "summary": "پایه معماری .NET 10 برای تفکیک مدیریت ارتباط ترازو از کلاینت دسکتاپ و حفظ سازگاری با سیستم‌های موجود.",
  "context": "گسترش نرم‌افزار مدیریت ترازو به چند کلاینت، نیازمند جداسازی منطق ارتباط دستگاه از نمایش و مدیریت کاربر است؛ یکپارچه‌سازی‌های موجود نباید بی‌دلیل شکسته شوند.",
  "role": "طراحی معماری و توسعه زیرساخت اولیه سرویس، کلاینت و قراردادهای مشترک.",
  "scope": [
    "سرویس مستقل مالک ارتباط دستگاه و API برای کلاینت‌ها",
    "کلاینت WinForms و قرارداد مشترک سرویس و رابط کاربر",
    "پایه احراز هویت نشست دستگاه و نمایش وضعیت اولیه در کلاینت",
    "طراحی با اولویت سازگاری قرارداد SQL و رفتار نسخه عملیاتی Sadr Scales",
    "مسیر توسعه چندکلاینتی، وب و موبایل به‌عنوان هدف معماری"
  ],
  "result": "زیرساخت و برش اولیه نشست PLUS در سورس پیاده‌سازی شده است؛ پذیرش سخت‌افزار و تکمیل وضعیت آنلاین و قابلیت‌های نسل عملیاتی باقی مانده‌اند. جایگزین عملیاتی Sadr Scales معرفی نمی‌شود.",
  "status": "پایه نسل جدید؛ در توسعه"
},
    en:{
  "title": "SadrScaleManager — next-generation service architecture",
  "summary": "A .NET 10 foundation separating scale communication from desktop clients while preserving existing integrations.",
  "context": "Multi-client scale management requires separating device operations from presentation while avoiding unnecessary breaks in existing integrations.",
  "role": "Designing the architecture and developing the initial service, client and shared contracts.",
  "scope": [
    "Independent device-communication service and client API",
    "WinForms desktop client and shared service/client contracts",
    "Initial device-session authentication and client status display",
    "Compatibility-first design around existing SQL contracts and Sadr Scales behavior",
    "Multi-client, web and mobile expansion as architectural goals"
  ],
  "result": "The foundation and initial PLUS session slice are implemented in source. Physical acceptance, complete online state and operational parity remain pending; it is not presented as a deployed Sadr Scales replacement.",
  "status": "Next-generation foundation; in development"
}},
  {slug:'sadr-rfid-checkout',category:'business',tags:['RFID','Retail Workflow','System Integration'],
    fa:{
  "title": "Sadr RFID Checkout؛ ارتباط کارت RFID و صندوق فروشگاهی",
  "summary": "برنامه واسط ویندوز برای تجمیع فاکتورهای مرتبط با کارت و انتقال بارکد فروش به نرم‌افزار حسابداری موجود.",
  "context": "فروشگاه دارای چند ترازو می‌تواند برای تحویل خریدهای مشتری به صندوق مرکزی از کارت استفاده کند، بدون جایگزینی نرم‌افزار حسابداری.",
  "role": "طراحی گردش کار و توسعه ابزار WinForms با .NET Framework 4.8 و SQL Server برای ارتباط کارت، فروش ترازو و صندوق.",
  "scope": [
    "خواندن کارت RFID از رابط سریال و نمایش فاکتورهای تسویه‌نشده مرتبط از ترازوهای مختلف",
    "انتقال بارکد فاکتورها به نرم‌افزار صندوق از طریق ورودی کاربر، Clipboard یا نمایش بارکد",
    "حفظ جلسه کارت و بازیابی وضعیت هنگام بازگشت به برنامه",
    "ثبت وضعیت تسویه تنها پس از تأیید صندوقدار از ثبت نهایی در حسابداری؛ انتقال بارکد به معنی پرداخت نیست",
    "نصاب ویندوز و تنظیم ارتباط با دیتابیس Sadr Scales و Reader"
  ],
  "result": "نمونه ابزار اختصاصی برای یکپارچه‌سازی فرایند صندوق بدون بازنویسی سیستم حسابداری. پذیرش Reader، فریمور و نرم‌افزار حسابداری واقعی پیش از توزیع لازم است.",
  "status": "ابزار داخلی؛ پذیرش محیط واقعی لازم"
},
    en:{
  "title": "Sadr RFID Checkout — RFID-assisted checkout",
  "summary": "Windows bridge grouping card-associated invoices and transferring sales barcodes to existing accounting software.",
  "context": "Multi-scale stores can use cards to bring a customer's purchases to central checkout without replacing accounting software.",
  "role": "Designing the workflow and developing a WinForms .NET Framework 4.8 and SQL Server bridge between card, scale sales and checkout.",
  "scope": [
    "Serial RFID card reading and unsettled invoice display across scales",
    "Invoice barcode transfer via user input, clipboard or displayed barcode",
    "Preserving card sessions and restoring state when returning to the application",
    "Settlement recorded only after cashier confirmation of final accounting entry; barcode transfer is not payment",
    "Windows installer and Sadr Scales database/reader configuration"
  ],
  "result": "A bespoke integration tool for checkout without rewriting accounting software. Real reader, firmware and accounting acceptance is required before distribution.",
  "status": "Internal tool; real-environment acceptance required"
}},
  {slug:'navexa',category:'software',tags:['Networking','Linux','Platform Engineering'],
    fa:{
  "title": "Navexa؛ پلتفرم مدیریت و پایش زیرساخت شبکه",
  "summary": "پروژه مستقل توسعه سرویس‌های شبکه و مدیریت دستگاه، با معماری چندنقشی و ابزارهای استقرار و نگهداری لینوکس.",
  "context": "نگهداری یک سرویس شبکه نیازمند هماهنگی میان مدیریت دسترسی، وضعیت سرویس‌ها، مشاهده‌پذیری و قابلیت بازیابی پس از خطاست.",
  "role": "طراحی معماری، توسعه مؤلفه‌های نرم‌افزاری و ابزارهای استقرار، مدیریت و پایش سرویس.",
  "scope": [
    "معماری مدیریت مرکزی و Agent برای تفکیک مدیریت و اجرای سرویس",
    "مدیریت چرخه کاربر و دستگاه و مشاهده وضعیت و مصرف",
    "پایش سلامت، ثبت رویداد، مدیریت خطا و سازوکار بازیابی سرویس",
    "بسته‌بندی و نصب لینوکس، به‌روزرسانی مدیریت‌شده و پشتیبان‌گیری رمزنگاری‌شده",
    "تجربه طراحی زیرساخت با ASP.NET Core، SQLite و سرویس‌های لینوکس"
  ],
  "result": "پروژه در مرحله آزمایشی پیش‌آلفا است. مستندات شاخه اصلی مربوط به مقاطع متفاوت توسعه‌اند؛ نسخه جاری سرورها یا پذیرش کامل عملیاتی از آن‌ها استنتاج نشده است. جزئیات دسترسی، مسیرهای شبکه و اطلاعات زیرساخت خصوصی باقی می‌مانند.",
  "status": "پروژه مستقل؛ پیش‌آلفا"
},
    en:{
  "title": "Navexa — network infrastructure management & monitoring",
  "summary": "Independent network-services and device-management project with a multi-role architecture and Linux deployment and maintenance tools.",
  "context": "Operating a network service requires coordinating access lifecycle, service state, observability and recovery.",
  "role": "Designing the platform architecture, software components and deployment, management and monitoring tooling.",
  "scope": [
    "Central management and agent architecture separating management from service execution",
    "User and device lifecycle and service/usage visibility",
    "Health monitoring, event logging, fault handling and service recovery",
    "Linux packaging and installation, managed updates and encrypted backup",
    "Infrastructure engineering with ASP.NET Core, SQLite and Linux services"
  ],
  "result": "The project is experimental/pre-alpha. Main-branch documentation reflects different development milestones; current server versions or complete operational acceptance are not inferred. Private access, routing and infrastructure details are withheld.",
  "status": "Independent project; pre-alpha"
}},
  {
    "slug": "navakhodro-crm",
    "category": "business",
    "tags": [
      "CRM",
      "BPM",
      "Sales Automation",
      "Lead Management"
    ],
    "linkedin": true,
    "fa": {
      "title": "نواخودرو؛ طراحی و استقرار سیستم یکپارچه فروش و بازاریابی",
      "summary": "مهندسی و خودکارسازی فرایندهای فروش و بازاریابی در بستر CRM ایده‌آل، در سازمانی با حدود ۱۵۰ نفر پرسنل و بیش از ۵۰ کاربر مستقیم.",
      "context": "ورود مشتری از کانال‌های مختلف و مشارکت چند نفر در چرخه فروش، نیازمند فرایندی مشترک، قابل پیگیری و متناسب با ساختار واقعی نواخودرو بود. هدف صرفاً نصب CRM نبود؛ مسئله طراحی و اجرای سیستم سازمانی متناسب با نیاز کسب‌وکار بود.",
      "role": "شناسایی مسئله، تحلیل نیازمندی‌ها، طراحی راهکار و فرایندهای کسب‌وکار، سفارشی‌سازی فرم‌ها و گردش کار در CRM ایده‌آل، خودکارسازی فروش و بازاریابی، آموزش کاربران، استقرار و اصلاح مستمر فرایندها را بر عهده داشتم.",
      "scope": [
        "ثبت و مدیریت متمرکز لیدهای شش کانال جذب؛ وب‌سایت، شبکه‌های اجتماعی، پیامک، تلفن، کارشوها و مراجعات حضوری به شوروم‌ها",
        "مدیریت کمپین‌ها و خودکارسازی گردش کار بازاریابی و فروش از اولین تماس تا نهایی شدن فروش",
        "ثبت افراد دخیل در چرخه فروش، تعیین درصد سهم مشارکت و محاسبه پورسانت بر همان مبنا",
        "طراحی و سفارشی‌سازی فرم‌ها و فرایندها در CRM ایده‌آل متناسب با ساختار نواخودرو",
        "آموزش کاربران، استقرار و اصلاح مستمر فرایندها بر اساس تجربه عملیاتی"
      ],
      "result": "سیستم وارد چرخه عملیاتی نواخودرو شد؛ در سازمانی با حدود ۱۵۰ پرسنل، بیش از ۵۰ نفر کاربر مستقیم داشت و بنا بر گزارش صاحب پروژه، تا دسامبر ۲۰۲۶ بیش از دو سال و نیم در حال استفاده بوده است. این پروژه نمونه طراحی و اجرای فرایند سازمانی، از شناسایی مسئله تا آموزش و بهبود مستمر است.",
      "status": "استقرار عملیاتی؛ بیش از ۲.۵ سال بهره‌برداری تا دسامبر ۲۰۲۶"
    },
    "en": {
      "title": "Navakhodro — integrated sales and marketing process design & implementation",
      "summary": "Business process engineering and sales and marketing automation on Ideal CRM for an organization of around 150 employees and more than 50 direct users.",
      "context": "Leads arrived from multiple channels, and several people contributed to the sales journey. Navakhodro needed a common, traceable workflow suited to its actual business structure. The goal was not merely installing CRM software but designing and implementing an organization-specific business system.",
      "role": "I led problem identification, requirements analysis, solution and business process design, customization of forms and workflows in Ideal CRM, sales and marketing automation, user training, rollout and ongoing process refinement.",
      "scope": [
        "Centralized lead management across six acquisition channels: website, social media, SMS, telephone, automotive shows and in-person showroom visits",
        "Campaign management and marketing and sales workflow automation from first contact to completed sale",
        "Tracking individual contributors, determining their percentage shares and calculating sales commissions accordingly",
        "Customizing Ideal CRM forms and processes to Navakhodro's organizational needs",
        "Training users, implementing the system and continuously refining processes based on operational feedback"
      ],
      "result": "The system entered operational use at Navakhodro. In an organization of around 150 employees, it served more than 50 direct users and, according to the project owner, remained in use for over two and a half years as of December 2026. It demonstrates an end-to-end approach to business process design, implementation, training and continuous improvement.",
      "status": "Operational deployment; 2.5+ years of use as of December 2026"
    }
  },
  {
  "slug": "sadr-payamgostar",
  "category": "business",
  "tags": [
    "BPM",
    "PayamGostar CRM",
    "Sepidar Integration",
    "Product Traceability"
  ],
  "fa": {
    "title": "توزین صدر؛ سیستم‌سازی بین‌واحدی در بستر CRM پیام‌گستر",
    "summary": "تحلیل و طراحی فرایندهای سازمانی، سفارشی‌سازی فرم‌ها و گردش کار پیام‌گستر، ردیابی محصولات و یکپارچه‌سازی با سپیدار.",
    "context": "نیاز یک شرکت تولیدی صرفاً مدیریت فروش نیست؛ اطلاعات مشتری، نماینده، محصول، گارانتی، خدمات و عملیات داخلی باید در طول چرخه کار قابل پیگیری باشند. در توزین صدر، امکانات موجود پیام‌گستر برای پاسخ‌گویی به همین نیازهای بین‌واحدی متناسب‌سازی شدند.",
    "role": "منطق کسب‌وکار، دسته‌بندی‌ها، قواعد، فرم‌ها و گردش کار را براساس نیاز واقعی توزین صدر تحلیل، طراحی و در بستر امکانات موجود پیام‌گستر سفارشی‌سازی و پیاده‌سازی کردم. پیام‌گستر و ابزارهای طراحی و یکپارچه‌سازی آن محصول توسعه‌یافته توسط شرکت سازنده‌اند؛ نقش من توسعه نرم‌افزار CRM یا موتور گردش کار از ابتدا نبود.",
    "scope": [
      "فروش و شبکه نمایندگان: دسته‌بندی لیدها و نمایندگان، فرصت فروش، قیمت‌گذاری چندسطحی و گردش تأیید پیش‌فاکتور",
      "یکپارچه‌سازی با سپیدار: انتقال خودکار مشتریان، پیش‌فاکتورهای تأییدشده و اطلاعات مالی مرتبط با خدمات پس از فروش",
      "شناسنامه محصول و ردیابی بر مبنای شماره سریال: ورود به انبار، حواله ارسال، دریافت‌کننده، گارانتی و سوابق خدمات",
      "مدیریت خدمات پس از فروش و نظرسنجی‌های چندمرحله‌ای فروش و خدمات",
      "سفارشی‌سازی فرم‌ها و گردش کار مالی، اداری، منابع انسانی، تولید، خرید و انبار"
    ],
    "result": "فرایندهای شرح‌داده‌شده در حال استفاده‌اند و اطلاعات و درخواست‌های مرتبط در بستر مشترک ثبت و پیگیری می‌شوند. در این فرایندها، اتکا به فایل‌های پراکنده اکسل و پیام‌های خارج از سیستم جای خود را به گردش کار و سوابق متمرکز داده است. انتقال خودکار اطلاعات به سپیدار نیز نیاز به ثبت مجدد همان اطلاعات را در مسیرهای تعریف‌شده برطرف می‌کند.",
    "status": "در بهره‌برداری عملیاتی"
  },
  "en": {
    "title": "Tozin Sadr — cross-functional business systems on PayamGostar CRM",
    "summary": "Business process analysis and design, customized PayamGostar forms and workflows, product traceability and integration with Sepidar accounting.",
    "context": "A manufacturer needs more than sales management: customer, dealer, product, warranty, service and internal operations information must remain traceable across the work lifecycle. At Tozin Sadr, existing PayamGostar capabilities were adapted to those cross-functional needs.",
    "role": "I analyzed and designed the business logic, classifications, rules, forms and workflows around Tozin Sadr’s needs, and configured and implemented them using existing PayamGostar capabilities. PayamGostar and its design and integration tools are products of their vendor; I did not develop the CRM or workflow engine from scratch.",
    "scope": [
      "Sales and dealer network: lead and dealer classification, sales opportunities, tiered pricing and quotation approval workflows",
      "Sepidar integration: automatic transfer of customer records, approved quotations and after-sales financial information",
      "Serial-number-based product history and traceability: warehouse entry, dispatch document, recipient, warranty and service history",
      "After-sales service management and multi-stage sales and service surveys",
      "Customized forms and workflows across finance, administration, HR, production, purchasing and warehousing"
    ],
    "result": "The described processes are in operational use, with associated information and requests recorded and tracked in a common environment. Within these processes, centralized workflows and records have replaced reliance on scattered spreadsheets and off-system messages. Automatic transfers to Sepidar also remove the need to re-enter the same information in the defined workflows.",
    "status": "In operational use"
  }
},
  {slug:'navakhodro-marketing',category:'data',tags:['Digital Marketing','SEO','Campaigns'],linkedin:true,
    fa:{
  "title": "نواخودرو؛ مدیریت دیجیتال مارکتینگ",
  "summary": "مدیریت حضور دیجیتال، توسعه و بهینه‌سازی وب‌سایت، کمپین‌های تبلیغاتی و تحلیل عملکرد بازاریابی در کسب‌وکار خودرو.",
  "context": "در بازاریابی خودرو، وب‌سایت، محتوای دیجیتال، تبلیغات، شبکه‌های اجتماعی و فرایند پیگیری مشتری باید در ارتباط با یکدیگر بررسی شوند. تحلیل عملکرد کانال‌ها به تصمیم‌گیری درباره اولویت فعالیت‌ها کمک می‌کند.",
  "role": "مدیر دیجیتال مارکتینگ نواخودرو شمال، اوت ۲۰۲۴ تا فوریه ۲۰۲۶؛ هدایت فعالیت‌های دیجیتال و پیوند بازاریابی با فرایند فروش و CRM.",
  "scope": [
    "هدایت توسعه و بهینه‌سازی وب‌سایت و SEO",
    "برنامه‌ریزی و ارزیابی کمپین‌های دیجیتال و فعالیت شبکه‌های اجتماعی",
    "تحلیل عملکرد بازاریابی و شاخص‌ها برای تشخیص فرصت‌های بهبود",
    "هماهنگی ثبت و پیگیری لیدها با فرایند فروش و CRM ایده‌آل"
  ],
  "result": "تجربه مدیریت اجرای بازاریابی در صنعت خودرو، همراه با تحلیل عملکرد و اتصال فعالیت‌های جذب مشتری به فرایند فروش. مطالعه موردی CRM نواخودرو مکمل این تجربه است.",
  "status": "سابقه حرفه‌ای؛ ۲۰۲۴–۲۰۲۶"
},
    en:{
  "title": "Navakhodro — digital marketing leadership",
  "summary": "Managing digital presence, website development and optimization, campaigns and marketing performance analysis in automotive retail.",
  "context": "Automotive marketing requires websites, content, advertising, social channels and customer follow-up to be considered together. Channel analysis informs activity priorities.",
  "role": "Digital Marketing Manager at Navakhodro Shomal, August 2024 to February 2026; leading digital activities and connecting marketing with sales processes and CRM.",
  "scope": [
    "Leading website development, optimization and SEO",
    "Planning and evaluating digital campaigns and social media activities",
    "Analyzing marketing performance and indicators to identify improvements",
    "Coordinating lead capture and follow-up with sales processes and Ideal CRM"
  ],
  "result": "Practical experience leading marketing in automotive retail, analyzing performance and connecting acquisition to sales processes. The Navakhodro CRM case study complements this experience.",
  "status": "Professional engagement; 2024–2026"
}},
  {slug:'pikapak-analytics',category:'data',tags:['Consumer Analytics','AI / ML','Strategy'],linkedin:true,
    fa:{
  "title": "پیکاپک؛ تحلیل داده در کسب‌وکار سمپلینگ",
  "summary": "تحلیل داده‌های مصرف‌کنندگان، علایق ثبت‌شده و بازخورد نمونه محصولات برای پشتیبانی از تصمیم‌های کسب‌وکار.",
  "context": "پیکاپک یک کسب‌وکار سمپلینگ محصول بود. برندها و کسب‌وکارها نمونه محصولات خود را در اختیار پلتفرم می‌گذاشتند؛ پیکاپک نمونه‌ها را به‌صورت رایگان برای کاربران ثبت‌نام‌شده ارسال می‌کرد و کاربران پس از استفاده، نظر خود را ثبت می‌کردند. ترکیب اطلاعات ثبت‌نام، علایق کاربران و بازخورد مصرف محصول، مجموعه بزرگی از داده‌های مصرف‌کننده ایجاد می‌کرد که برای تصمیم‌گیری در مراحل مختلف کسب‌وکار اهمیت داشت.",
  "role": "تحلیلگر ارشد داده و مشاور استراتژی دیجیتال در پیکاپک، اوت ۲۰۲۳ تا فوریه ۲۰۲۴؛ تحلیل داده‌های کاربران و مصرف‌کنندگان و تبدیل یافته‌ها به ورودی تصمیم‌های کسب‌وکار و بازاریابی.",
  "scope": [
    "شناخت مدل کسب‌وکار سمپلینگ و ارتباط داده با مراحل ارائه نمونه و دریافت بازخورد",
    "تحلیل اطلاعات کاربران، علایق اعلام‌شده و نظرات پس از استفاده از محصول",
    "تحلیل الگوهای رفتار و ترجیحات مصرف‌کننده و شناخت گروه‌های مخاطب",
    "تحلیل و طراحی پرسونای مشتری و بررسی کاربرد روش‌های یادگیری ماشین",
    "استفاده از یافته‌های تحلیلی برای تصمیم‌گیری در مراحل مختلف سیستم و استراتژی دیجیتال",
    "تحلیل و تدوین استراتژی وب‌سایت و شبکه‌های اجتماعی بر پایه شناخت مخاطب"
  ],
  "result": "این تجربه نمونه‌ای از پیوند مستقیم تحلیل داده با مدل کسب‌وکار است: داده صرفاً برای گزارش‌گیری جمع نمی‌شد، بلکه شناخت کاربران و بازخورد نمونه محصولات به تصمیم‌های مراحل مختلف پلتفرم جهت می‌داد. حجم عددی داده‌ها، الگوریتم‌های خاص و اثر کمی تأییدنشده ذکر نشده‌اند.",
  "status": "سابقه حرفه‌ای؛ ۲۰۲۳–۲۰۲۴"
},
    en:{
  "title": "PikaPak — analytics in a product-sampling business",
  "summary": "Consumer analytics using declared interests, user information and product-sample feedback to support business decisions.",
  "context": "PikaPak was a product-sampling business. Brands and businesses supplied product samples; PikaPak distributed samples free of charge to registered users, who provided feedback after using them. Registration information, declared interests and product feedback together generated a substantial body of consumer data relevant to decisions across the business.",
  "role": "Senior Data Analyst and digital strategy consultant at PikaPak, August 2023 to February 2024; analyzing user and consumer data and turning findings into inputs for business and marketing decisions.",
  "scope": [
    "Understanding the sampling business model and how data connects sample distribution and feedback",
    "Analyzing user information, declared interests and post-use product feedback",
    "Identifying consumer behavior and preference patterns and understanding audience segments",
    "Customer persona analysis and design, and exploration of machine learning applications",
    "Using analytical findings to inform decisions across platform stages and digital strategy",
    "Website and social media strategy informed by audience understanding"
  ],
  "result": "An example of analytics connected directly to a business model: data was not collected merely for reporting; user understanding and product feedback informed decisions across the platform. Unverified data volumes, specific algorithms and quantified impacts are not claimed.",
  "status": "Professional engagement; 2023–2024"
}},
  {slug:'business-analytics-okr',category:'data',tags:['KPI / OKR','Dashboards','Python / R','AI Agents','Automation'],linkedin:true,
    fa:{
  "title": "تحلیل داده، داشبوردهای مدیریتی و اتوماسیون هوشمند",
  "summary": "تجربه تحلیل داده کسب‌وکار، طراحی شاخص و داشبورد، توسعه عامل‌های هوش مصنوعی و خودکارسازی فرایندها.",
  "context": "داده‌های فروش، تولید، بازاریابی و عملکرد سازمان باید به پرسش‌های مدیریتی و اقدام مشخص تبدیل شوند. داشبورد، تحلیل آماری و اتوماسیون زمانی ارزشمندند که متناسب با نیاز واقعی کسب‌وکار طراحی شوند.",
  "role": "تحلیلگر و توسعه‌دهنده راهکارهای داده‌محور در پروژه‌های مستقل و مسئولیت‌های فناوری و تحلیل در توزین صدر؛ طراحی و ساخت داشبورد و ابزارهای تحلیلی و هوش مصنوعی متناسب با نیاز.",
  "scope": [
    "تحلیل داده‌های کسب‌وکار، بازاریابی و عملکرد با روش‌های آماری و ابزارهایی مانند Python و R",
    "تعریف شاخص‌های عملکرد، چارچوب KPI و OKR و طراحی گزارش‌ها برای تصمیم‌گیری مدیریتی",
    "ساخت داشبوردهای موردنیاز کسب‌وکارها؛ در تجربه‌های پیشین با Power BI و ابزارهای IBM",
    "انتخاب روش و ابزار توسعه داشبورد براساس نیاز هر پروژه؛ Power BI و ابزارهای IBM دیگر ابزار جاری من نیستند",
    "توسعه عامل‌های هوش مصنوعی (AI Agents) و راهکارهای تحلیل و خودکارسازی فعالیت‌های کسب‌وکار",
    "ترکیب دانش تحلیل، طراحی فرایند و برنامه‌نویسی برای تبدیل نیاز گزارش‌گیری یا عملیات به راهکار کاربردی"
  ],
  "result": "مجموعه‌ای از تجربه‌های واقعی در تبدیل داده به تحلیل، داشبورد و تصمیم و استفاده از هوش مصنوعی برای خودکارسازی فعالیت‌ها. این معرفی به یک مشتری یا یک داشبورد مشخص محدود نیست و ادعای نتیجه عددی یا قابلیت خودمختاری کامل عامل‌ها ندارد.",
  "status": "مجموعه تجربه‌های تحلیلی و توسعه راهکار"
},
    en:{
  "title": "Business analytics, management dashboards & intelligent automation",
  "summary": "Business data analysis, metrics and dashboards, AI agent development and workflow automation.",
  "context": "Sales, production, marketing and organizational data need to inform management questions and actions. Dashboards, statistical analysis and automation are valuable when tailored to real business needs.",
  "role": "Data analyst and developer of data-driven solutions across independent projects and technology/data responsibilities at Tozin Sadr; designing and building analytical dashboards, tools and AI solutions.",
  "scope": [
    "Business, marketing and performance analysis using statistical methods and tools such as Python and R",
    "Defining performance measures, KPI and OKR frameworks, and reports for management decisions",
    "Building dashboards requested by businesses; earlier experience included Power BI and IBM tools",
    "Selecting dashboard development methods and tools to suit each project; Power BI and IBM tools are no longer my current tools",
    "Developing AI agents and solutions for analytics and business workflow automation",
    "Combining analysis, process design and programming to turn reporting and operational requirements into practical solutions"
  ],
  "result": "A body of practical work turning data into analysis, dashboards and decisions, and applying AI to automate activities. It is not presented as one client case or a claim of quantified impact or fully autonomous agents.",
  "status": "Analytical and solution-development experience"
}},
  {
  "slug": "technical-training",
  "category": "training",
  "tags": [
    "Technical Training",
    "Knowledge Transfer",
    "Production Training",
    "CRM Enablement"
  ],
  "linkedin": true,
  "fa": {
    "title": "آموزش فنی، سازمانی و انتقال دانش",
    "summary": "تجربه آموزش نمایندگان، کارکنان تولید و کاربران سیستم‌های سازمانی در کنار توسعه محصول و استقرار فرایند.",
    "context": "توسعه محصول یا استقرار سیستم با تحویل ابزار پایان نمی‌یابد. تیم اجرایی باید قابلیت‌ها، مسئولیت‌ها و روش انجام کار را بشناسد تا بتواند از راهکار استفاده کند.",
    "role": "آموزش فنی محصول به کارکنان و نمایندگان توزین صدر، آموزش روش مونتاژ و آزمون به کارکنان تولید، و آموزش کاربران در مسیر استقرار CRM ایده‌آل نواخودرو. نمونه دوره‌های نمایندگان در سال‌های ۲۰۱۴ و ۲۰۱۵ در سوابق حرفه‌ای ثبت شده‌اند.",
    "scope": [
      "آموزش قابلیت‌های محصول و نحوه استفاده و پشتیبانی به واحدها و نمایندگان",
      "آموزش کارکنان تولید براساس روند مونتاژ، دستورالعمل کار و آزمون",
      "توضیح فرایندها و نقش‌ها به کاربران CRM و همراهی با اصلاح تدریجی سیستم",
      "انتقال دانش مهندسی و سازمانی متناسب با نیاز واقعی مخاطبان"
    ],
    "result": "آموزش بخشی از انتقال راهکار به تیم اجرایی بوده است؛ از محصولات تولیدی تا فرایندهای سازمانی. این تجربه پشتوانه طراحی آموزش کاربردی متناسب با مسئله کسب‌وکار است.",
    "status": "تجربه آموزش فنی و سازمانی"
  },
  "en": {
    "title": "Technical and organizational training & knowledge transfer",
    "summary": "Training representatives, production staff and business-system users alongside product development and process deployment.",
    "context": "Product development and system rollout do not end with tool delivery. Operating teams need to understand capabilities, responsibilities and work methods to use a solution.",
    "role": "Technical product training for Tozin Sadr staff and representatives, assembly and test training for production staff, and user training during the Navakhodro Ideal CRM rollout. Representative training examples from 2014 and 2015 are recorded in the professional profile.",
    "scope": [
      "Product capabilities, operation and support training for teams and representatives",
      "Training production staff in assembly sequences, work instructions and testing",
      "Explaining workflows and responsibilities to CRM users and supporting iterative improvements",
      "Transferring engineering and organizational knowledge suited to participants’ actual needs"
    ],
    "result": "Training has formed part of handing solutions over to operating teams, from manufactured products to organizational processes. It underpins practical learning designed around business needs.",
    "status": "Technical and organizational training experience"
  }
},
];
export const projectSource=(p:Project)=>p.publicUrl||(p.linkedin?linkedin:undefined);
