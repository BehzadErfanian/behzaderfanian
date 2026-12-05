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
    fa:{title:'SADR POS Scale SDK و Runtime توسعه‌دهندگان',summary:'ابزار اتصال نرم‌افزارهای ویندوزی و وب به ترازو، همراه با مستندات و نمونه‌ها.',context:'توسعه‌دهندهٔ نرم‌افزار فروش نباید برای دریافت وزن و کار با ترازو، ارتباط دستگاه را از ابتدا پیاده‌سازی کند.',role:'توسعهٔ مسیر SDK و ابزارهای ارتباط دستگاه در مجموعهٔ محصولات صدر.',scope:['رابط ارتباطی قابل استفاده در نرم‌افزارهای دیگر','Runtime توسعه‌دهندگان، نمایشگر وزن و نمونه‌های ویندوزی و وب','مستندات نصب، سازگاری، نسخه‌بندی و راهنمای توسعه'],result:'یک مسیر عمومی و مستند برای ارزیابی و توسعهٔ اتصال ترازو. وضعیت نسخه‌ها و محدودیت استفاده در مخزن عمومی مشخص می‌شود.',status:'SDK عمومی؛ Runtime در مرحلهٔ Preview'},
    en:{title:'SADR POS Scale SDK & developer runtime',summary:'Tools connecting Windows and web applications to scales, with documentation and samples.',context:'Retail application developers should not need to implement device communication from scratch to read weight and work with a scale.',role:'Developing the SDK and device-connectivity tooling within the Sadr product ecosystem.',scope:['A reusable interface for application integration','Developer runtime, weight display, Windows and web examples','Installation, compatibility, versioning and developer guidance'],result:'A public, documented path for integration development and evaluation. Current release status and usage limits are defined in the repository.',status:'Public SDK; runtime preview'}},
  {slug:'sadr-pos-scale',category:'software',tags:['.NET','WPF','Serial Connectivity'],
    fa:{title:'ابزار ویندوزی اتصال و تنظیم POS Scale',summary:'نرم‌افزار ارتباط و کنترل دستگاه، همراه با کتابخانهٔ ارتباطی قابل استفادهٔ مجدد.',context:'کاربر و تیم فنی به ابزار روشن برای مشاهدهٔ وزن، بررسی ارتباط و اجرای تنظیمات دستگاه نیاز دارند.',role:'توسعهٔ نرم‌افزار ارتباط سخت‌افزار و رابط کاربری ویندوز.',scope:['اتصال و قطع ارتباط و مشاهدهٔ وزن زنده','فرمان‌های روزمرهٔ دستگاه و ابزارهای تنظیم','تفکیک کتابخانهٔ ارتباط از برنامهٔ کاربر'],result:'نمونه‌ای از تبدیل ارتباط سطح دستگاه به یک ابزار کاربردی و قابل نگهداری برای ویندوز.',status:'پروژهٔ توسعهٔ نرم‌افزار دستگاه'},
    en:{title:'Windows POS Scale connectivity utility',summary:'A device communication and configuration application with a reusable connectivity library.',context:'Users and technical teams need clear tools to view weight, inspect connectivity and configure devices.',role:'Developing device communication software and a Windows user interface.',scope:['Connect/disconnect and live weight display','Everyday device commands and configuration tooling','Separating the communication library from the user application'],result:'Turning device-level communication into a practical, maintainable Windows tool.',status:'Device software development project'}},
  {slug:'sadr-scales-integration',category:'software',tags:['POS / ERP','C# SDK','SQL'],publicUrl:'https://github.com/BehzadErfanian/SadrScales-Integration',
    fa:{title:'Sadr Scales Integration؛ اتصال POS و ERP',summary:'SDK و مستندات عمومی اتصال نرم‌افزارهای POS، ERP و حسابداری به Sadr Scales.',context:'یکپارچه‌سازی به قراردادی روشن برای تبادل کالا و فروش و تعیین مسئولیت هر سیستم نیاز دارد.',role:'ارائه و نگهداری مجموعهٔ یکپارچه‌سازی، همراه با توزین صدر؛ مطابق معرفی عمومی مخزن.',scope:['SDK، قرارداد SQL و راهنمای شروع','نمونهٔ C#، نمونه‌های SQL و مستندات سازگاری','تفکیک ارتباط نرم‌افزار سازمانی از پروتکل اختصاصی دستگاه'],result:'مسیر مستند برای توسعه‌دهنده و مرز روشن میان نرم‌افزار فروشگاهی، Sadr Scales و ارتباط دستگاه.',status:'پروژهٔ عمومی'},
    en:{title:'Sadr Scales Integration — POS & ERP connectivity',summary:'Public SDK and documentation connecting POS, ERP and accounting software to Sadr Scales.',context:'Integration needs a clear catalog and sales contract, with explicit responsibility for each system.',role:'Providing and maintaining the integration toolkit with Tozin Sadr, as attributed in the public repository.',scope:['SDK, SQL contract and getting-started guide','C# sample, SQL recipes and compatibility documentation','Separating enterprise integration from proprietary device communication'],result:'A documented developer path and clear boundaries between business applications, Sadr Scales and device connectivity.',status:'Public project'}},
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
    fa:{title:'Sadr Retail Platform؛ ترازوی لمسی و فروش',summary:'توسعهٔ تجربهٔ فروش لمسی در پیوند ترازو، کالا، سبد خرید و رسید.',context:'یک محصول فروشگاهی باید تجربهٔ سریع کاربر، منطق فروش و ارتباط تجهیزات را در یک مسیر منسجم جمع کند.',role:'طراحی و توسعهٔ محصول نرم‌افزاری فروشگاهی با نگاه به سخت‌افزار ترازو و عملیات فروش.',scope:['رابط فروش لمسی و مدیریت کالا و سبدها','منطق فروش، فاکتور، گزارش و طراحی رسید','معماری ارتباط با برد توزین و تجهیزات جانبی'],result:'نمونهٔ توسعهٔ محصول در مرز UI، داده و سخت‌افزار؛ قابلیت‌های ثبت‌شده در سورس به معنی پذیرش عملیاتی همهٔ تجهیزات نیست.',status:'در حال توسعه و ارزیابی'},
    en:{title:'Sadr Retail Platform — touch scale & checkout',summary:'A touch-first retail experience connecting scales, catalog, shopping baskets and receipts.',context:'Retail products need to combine fast user interaction, sales logic and device connectivity in one coherent workflow.',role:'Designing and developing a retail software product around weighing hardware and store operations.',scope:['Touch sales UI, catalog and basket management','Sales, invoicing, reporting and receipt design','Architecture for scale-board and peripheral connectivity'],result:'Product work spanning UI, data and hardware. Features present in source are not a claim of full operational hardware acceptance.',status:'In development & evaluation'}},
  {slug:'sadr-scale-simulator',category:'labs',tags:['Simulation','Digital Twin','QA'],
    fa:{title:'شبیه‌ساز ترازو و آزمایش بار فروش',summary:'ابزار مهندسی برای بازسازی رفتار ترازو و بررسی سناریوهای ارتباط و فروش.',context:'همهٔ سناریوهای قطع ارتباط، حجم فروش و بازیابی را نمی‌توان به‌آسانی با دستگاه فیزیکی تکرار کرد.',role:'توسعهٔ ابزارهای شبیه‌سازی و ارزیابی ارتباط نرم‌افزار و دستگاه.',scope:['بازسازی رفتار مدل‌های دستگاه در محیط آزمایش','سناریوهای فروش، ارتباط و قطع و وصل','گزارش و ابزارهای بررسی بار و تطبیق نتایج'],result:'امکان بررسی تکرارپذیر سناریوهای مهندسی؛ پذیرش نهایی تغییرات جدید به آزمون محیط واقعی وابسته است.',status:'ابزار داخلی؛ توسعه و اعتبارسنجی'},
    en:{title:'Scale simulator & sales-load laboratory',summary:'Engineering tooling to reproduce scale behavior and examine sales and connectivity scenarios.',context:'Connection failures, sales volume and recovery conditions are not always easy to reproduce with physical devices.',role:'Developing simulation and evaluation tools for device/application communication.',scope:['Modeling device-family behavior in a lab','Sales, connection and interruption scenarios','Load analysis, reporting and result comparison'],result:'More repeatable engineering investigation; new changes still require real-environment acceptance.',status:'Internal tool; development & validation'}},
  {slug:'sadr-pos-integration-lab',category:'labs',tags:['Integration Testing','POS','Recovery'],
    fa:{title:'آزمایشگاه یکپارچه‌سازی POS',summary:'شبیه‌سازی سمت نرم‌افزار فروشگاهی برای بررسی تبادل کالا و فروش.',context:'صحت ارتباط فقط با برقرارشدن اتصال اثبات نمی‌شود؛ ذخیرهٔ مقصد، تکرار و بازیابی بعد از خطا هم اهمیت دارند.',role:'توسعهٔ شبیه‌ساز POS و آزمایشگاه بررسی قرارداد یکپارچه‌سازی.',scope:['تبادل و بررسی دادهٔ کالا','خواندن و ذخیرهٔ فروش و کنترل تکرار','سناریوهای راه‌اندازی مجدد و بازیابی'],result:'ابزار عملی برای بررسی رفتار نرم‌افزار مقصد و ارزیابی مسیر یکپارچه‌سازی.',status:'آزمایشگاه داخلی یکپارچه‌سازی'},
    en:{title:'POS integration laboratory',summary:'A retail application simulator for catalog and sales integration scenarios.',context:'Connectivity alone does not establish correctness. Destination storage, duplicates and recovery after failures matter too.',role:'Developing a POS simulator and integration-contract laboratory.',scope:['Catalog exchange and validation','Sales reads, destination storage and duplicate handling','Restart and recovery scenarios'],result:'A practical way to examine destination application behavior and evaluate integration flows.',status:'Internal integration laboratory'}},
  {slug:'sadr-scale-file-lab',category:'labs',tags:['Data Validation','Engineering Tools','Reports'],
    fa:{title:'آزمایشگاه فایل و دادهٔ ترازو',summary:'ابزار ساخت دادهٔ آزمایشی، بازرسی فایل و تطبیق گزارش‌های دستگاه.',context:'بررسی رفتار ثبت دادهٔ دستگاه به ابزار قابل تکرار برای تولید نمونه و مقایسهٔ خروجی‌ها نیاز دارد.',role:'توسعهٔ ابزار مهندسی بازرسی و اعتبارسنجی داده‌های ترازو.',scope:['تولید مجموعه‌دادهٔ آزمایشی','بازرسی و تطبیق بین فایل‌ها و گزارش‌ها','خروجی گزارش برای پیگیری اختلاف‌ها'],result:'کمک به شناخت و بررسی سازگاری دادهٔ دستگاه بدون انتشار جزئیات داخلی فرمت‌ها.',status:'ابزار مهندسی داخلی'},
    en:{title:'Scale file & data laboratory',summary:'Test-data generation, file inspection and device report comparison.',context:'Device data behavior requires repeatable ways to generate examples and compare outputs.',role:'Developing engineering tools for inspection and validation of scale data.',scope:['Synthetic test-dataset generation','Cross-file and report consistency checks','Reporting for discrepancy investigation'],result:'Supporting device-data consistency analysis while keeping internal format details private.',status:'Internal engineering tool'}},
  {slug:'pos-protocol-lab',category:'labs',tags:['Serial Communication','Device Testing','R&D'],
    fa:{title:'آزمایشگاه ارتباط ترازو و کارتخوان',summary:'ابزار تحقیق و توسعه برای بررسی تبادل مبلغ میان تجهیزات فروشگاهی.',context:'آزمایش ارتباط تجهیزات به مشاهده‌پذیری، ثبت رویداد و تفکیک ارتباط فنی از نتیجهٔ واقعی تراکنش نیاز دارد.',role:'توسعهٔ ابزار داخلی بررسی ارتباط و سناریوهای آزمایش دستگاه.',scope:['دریافت و نمایش اطلاعات آزمایشی ارتباط','ابزار ارسال و مشاهدهٔ رویدادها در محیط تحقیق و توسعه','کمک به بررسی سازگاری تجهیزات'],result:'ابزاری برای عیب‌یابی و بررسی ارتباط؛ برقراری ارتباط به‌تنهایی به معنی تأیید پرداخت بانکی نیست.',status:'آزمایشگاه داخلی تحقیق و توسعه'},
    en:{title:'Scale & payment-terminal connectivity lab',summary:'R&D tooling to examine amount exchange between retail devices.',context:'Device tests need observability and event logging, while keeping technical connectivity distinct from an actual transaction outcome.',role:'Developing internal connectivity investigation and device-testing tools.',scope:['Receiving and displaying test communication data','Sending and observing events in an R&D environment','Supporting equipment compatibility investigation'],result:'A diagnostic tool for communication analysis. A working connection is not itself evidence of an approved bank payment.',status:'Internal R&D laboratory'}},
  {slug:'sadr-license-manager',category:'software',tags:['Software Licensing','Client SDK','Product Lifecycle'],
    fa:{title:'مدیریت لایسنس و چرخهٔ نرم‌افزار',summary:'ابزار داخلی مدیریت مجوز استفاده و اتصال قابلیت‌های لایسنس به محصول.',context:'توزیع و پشتیبانی نرم‌افزار تجاری، علاوه بر قابلیت محصول، به مدیریت چرخهٔ مجوز و مشتری نیاز دارد.',role:'توسعهٔ ابزار مدیریت لایسنس و مؤلفهٔ سمت نرم‌افزار.',scope:['مدیریت مجوزها و وضعیت استفاده','مؤلفهٔ کلاینت برای اتصال به محصول','پشتیبانی از فرایند مدیریت مشتری و ابزارهای فنی'],result:'نگاه به نرم‌افزار به‌عنوان محصولی با چرخهٔ توزیع، استفاده و پشتیبانی.',status:'ابزار داخلی محصول'},
    en:{title:'Software licensing & product lifecycle',summary:'Internal tooling to manage software entitlements and integrate licensing into the product.',context:'Commercial software needs a distribution and support lifecycle alongside its feature set.',role:'Developing license-management tooling and a product-side client component.',scope:['Entitlement and usage-state management','A client component integrated with the application','Supporting customer and technical management workflows'],result:'Treating software as a product with a lifecycle of distribution, use and support.',status:'Internal product tool'}},
  {slug:'sadr-scale-manager',category:'software',tags:['Service Architecture','.NET','Multi-client'],
    fa:{title:'نسل جدید مدیریت ترازو؛ SadrScaleManager',summary:'معماری سرویس‌محور برای جداسازی ارتباط دستگاه از رابط‌های کاربری.',context:'گسترش از یک برنامهٔ دسکتاپ به چند کلاینت، به مرزبندی روشن میان منطق دستگاه و رابط کاربر نیاز دارد.',role:'طراحی و توسعهٔ پایهٔ نسل جدید مدیریت دستگاه.',scope:['سرویس ارتباط و هماهنگی دستگاه','کلاینت دسکتاپ و قرارداد مشترک ارتباط','طراحی مسیر توسعهٔ API و کلاینت‌های بعدی'],result:'زیرساخت اولیه برای توسعهٔ نسل بعدی؛ امکانات آینده به‌عنوان قابلیت عملیاتی فعلی معرفی نمی‌شوند.',status:'نسل جدید؛ در حال توسعه'},
    en:{title:'SadrScaleManager — next-generation device management',summary:'A service-based architecture separating device communication from user interfaces.',context:'Moving beyond one desktop application requires explicit boundaries between device operations and multiple clients.',role:'Designing and developing the foundation of next-generation device management.',scope:['Device communication and coordination service','Desktop client and shared contracts','A path toward APIs and additional clients'],result:'An initial foundation for the next generation, with future capabilities kept distinct from current operational features.',status:'Next generation; in development'}},
  {slug:'sadr-rfid-checkout',category:'business',tags:['RFID','Retail Workflow','System Integration'],
    fa:{title:'RFID Checkout؛ اتصال کارت به فرایند صندوق',summary:'ابزار واسط RFID برای هماهنگی فروش ترازو و کار صندوق فروشگاهی.',context:'بهبود گردش کار صندوق می‌تواند بدون جایگزینی کامل نرم‌افزار حسابداری، به یک ابزار ارتباطی کوچک و هدفمند نیاز داشته باشد.',role:'توسعهٔ برنامهٔ واسط میان کارتخوان RFID، اطلاعات فروش و فرایند صندوق.',scope:['خواندن کارت و نمایش فروش مرتبط','انتقال اطلاعات مورد نیاز به نرم‌افزار صندوق','حفظ نقش کاربر در تأیید نهایی عملیات'],result:'نمونه‌ای از حل مسئلهٔ عملیاتی با یک ابزار نرم‌افزاری متصل به سخت‌افزار.',status:'ابزار داخلی؛ نیازمند پذیرش محیط واقعی'},
    en:{title:'RFID Checkout — connecting cards to checkout',summary:'An RFID bridge supporting the workflow between scale sales and retail checkout.',context:'Improving checkout can require a small, focused bridge rather than replacing an existing accounting application.',role:'Developing an application between the RFID reader, sales information and cashier workflow.',scope:['Card reading and related-sales display','Passing the needed information to checkout software','Keeping final confirmation under operator control'],result:'A focused operational solution connecting software and physical equipment.',status:'Internal tool; real-environment acceptance required'}},
  {slug:'navexa',category:'software',tags:['Networking','Linux','Platform Engineering'],
    fa:{title:'Navexa؛ پلتفرم مدیریت دسترسی شبکه',summary:'پروژهٔ مستقل برای طراحی پلتفرم شبکه، مدیریت دستگاه و عملیات سرویس.',context:'یک سرویس شبکه به هماهنگی ارتباط، مدیریت دستگاه، مشاهدهٔ وضعیت و فرایند نگهداری نیاز دارد.',role:'طراحی و توسعهٔ پلتفرم و ابزارهای مدیریت و استقرار.',scope:['مدیریت کاربر و دستگاه و وضعیت سرویس','مؤلفه‌های شبکه و عملیات روی لینوکس','ابزارهای استقرار، نگهداری و بازیابی'],result:'تجربهٔ توسعهٔ پلتفرم در پیوند نرم‌افزار، شبکه و عملیات؛ پروژه در مرحلهٔ آزمایشی است.',status:'پروژهٔ مستقل؛ پیش‌آلفا'},
    en:{title:'Navexa — network access management platform',summary:'An independent project in networking, device management and service operations.',context:'A network service brings together connectivity, device lifecycle, observability and maintainable operations.',role:'Designing and developing the platform and its management and deployment tooling.',scope:['User/device management and service visibility','Networking components and Linux operations','Deployment, maintenance and recovery tooling'],result:'Platform engineering across software, networking and operations, currently at an experimental stage.',status:'Independent project; pre-alpha'}},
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
    fa:{title:'نواخودرو؛ مدیریت دیجیتال مارکتینگ',summary:'هدایت وب‌سایت، SEO، تبلیغات آنلاین و تحلیل عملکرد بازاریابی.',context:'حضور دیجیتال یک کسب‌وکار خودرویی باید میان وب‌سایت، کمپین و شبکه‌های اجتماعی هماهنگ باشد و با شاخص‌های روشن بررسی شود.',role:'مدیر دیجیتال مارکتینگ نواخودرو شمال، اوت ۲۰۲۴ تا فوریهٔ ۲۰۲۶.',scope:['هدایت توسعه و بهینه‌سازی وب‌سایت','برنامه‌ریزی و بهینه‌سازی تبلیغات و SEO','هماهنگی شبکه‌های اجتماعی و تحلیل KPIها'],result:'تجربهٔ مدیریت اجرای بازاریابی و اتصال تصمیم‌های کمپین به داده و عملکرد.',status:'سابقهٔ حرفه‌ای؛ ۲۰۲۴–۲۰۲۶'},
    en:{title:'Navakhodro — digital marketing leadership',summary:'Leading website development, SEO, online advertising and marketing performance analysis.',context:'Automotive digital marketing needs coordinated websites, campaigns and social channels, examined through clear performance measures.',role:'Digital Marketing Manager at Navakhodro Shomal, August 2024 to February 2026.',scope:['Website development and optimization','Online campaign planning, optimization and SEO','Social media coordination and KPI analysis'],result:'Practical leadership of marketing execution, connecting campaign decisions with data and performance.',status:'Professional engagement; 2024–2026'}},
  {slug:'pikapak-analytics',category:'data',tags:['Consumer Analytics','AI / ML','Strategy'],linkedin:true,
    fa:{title:'پیکاپک؛ تحلیل مصرف‌کننده و استراتژی دیجیتال',summary:'تحلیل داده، پرسونای مشتری و استفاده از AI و یادگیری ماشین در شناخت مخاطب.',context:'در پلتفرم توزیع نمونهٔ محصول، شناخت رفتار و نیاز مصرف‌کننده به تصمیم‌های بازاریابی و تجربهٔ وب‌سایت متصل است.',role:'تحلیلگر ارشد داده و مشاور استراتژی دیجیتال در پیکاپک، اوت ۲۰۲۳ تا فوریهٔ ۲۰۲۴.',scope:['تحلیل داده و رفتار مصرف‌کننده','تحلیل و طراحی پرسونای مشتری و کاربردهای یادگیری ماشین','استراتژی وب‌سایت و شبکه‌های اجتماعی'],result:'تجربهٔ تبدیل تحلیل مخاطب به ورودی تصمیم‌های بازاریابی و استراتژی دیجیتال.',status:'سابقهٔ حرفه‌ای؛ ۲۰۲۳–۲۰۲۴'},
    en:{title:'PikaPak — consumer analytics & digital strategy',summary:'Data analysis, customer personas and AI/ML applications for audience insight.',context:'A product-sampling platform connects consumer understanding with marketing decisions and the website experience.',role:'Senior Data Analyst and digital strategy consultant at PikaPak, August 2023 to February 2024.',scope:['Consumer data and behavior analysis','Customer personas and machine learning applications','Website and social media strategy'],result:'Experience translating audience analysis into input for marketing and digital strategy decisions.',status:'Professional engagement; 2023–2024'}},
  {slug:'business-analytics-okr',category:'data',tags:['KPI / OKR','Power BI / Tableau','Python / R'],linkedin:true,
    fa:{title:'تحلیل داده، داشبورد و چارچوب KPI / OKR',summary:'مجموعهٔ تجربه‌های اجرایی در تحلیل کسب‌وکار، سنجش عملکرد و مدل‌سازی داده.',context:'دادهٔ تولید، فروش و بازاریابی زمانی قابل استفاده می‌شود که به پرسش، شاخص و اقدام مشخص متصل باشد.',role:'تحلیلگر داده در پروژه‌های مستقل و مسئولیت‌های فناوری و تحلیل در صدر.',scope:['تحلیل دادهٔ کسب‌وکار و بازاریابی','تعریف شاخص و چارچوب OKR و داشبورد عملکرد','کار با Python، R، Power BI، Tableau و روش‌های یادگیری ماشین'],result:'تجربهٔ پروژه‌محور در پیوند تحلیل داده و تصمیم مدیریتی؛ این صفحه مجموعهٔ حوزه‌های کاری را معرفی می‌کند.',status:'مجموعهٔ تجربه‌های تحلیلی'},
    en:{title:'Business analytics, dashboards & KPI / OKR',summary:'Practical work in business analysis, performance measurement and data modeling.',context:'Production, sales and marketing data becomes useful when tied to a clear question, metric and action.',role:'Data analyst in independent projects and technology/data responsibilities at Tozin Sadr.',scope:['Business and marketing data analysis','Performance metrics, OKR frameworks and dashboards','Python, R, Power BI, Tableau and machine learning methods'],result:'Project-based experience connecting analysis with management decisions. This page describes a body of work rather than one client engagement.',status:'A body of analytical work'}},
  {slug:'technical-training',category:'training',tags:['Technical Training','Knowledge Transfer','Product Support'],linkedin:true,
    fa:{title:'آموزش فنی نمایندگان و انتقال دانش محصول',summary:'آموزش نمایندگان شرکت و پیوند دانش مهندسی با استفاده و پشتیبانی محصول.',context:'کیفیت محصول به توانایی تیم و شبکهٔ نمایندگان در استفاده، تنظیم و پشتیبانی آن هم وابسته است.',role:'تدریس دوره‌های آموزشی نمایندگان شرکت؛ نمونه‌های سال‌های ۲۰۱۴ و ۲۰۱۵ در سوابق لینکدین ثبت شده‌اند.',scope:['آموزش فنی محصول و ارتباط با نمایندگان','تبدیل دانش مهندسی به محتوای قابل استفاده','توجه به نیازهای بهره‌برداری و پشتیبانی'],result:'تجربهٔ انتقال دانش در کنار طراحی محصول و توسعهٔ نرم‌افزار.',status:'تجربهٔ آموزش فنی'},
    en:{title:'Technical training & product knowledge transfer',summary:'Training company representatives, connecting engineering knowledge to product use and support.',context:'Product quality also depends on the ability of teams and representatives to use, configure and support it.',role:'Teaching company representative courses, with 2014 and 2015 examples recorded in the LinkedIn experience media.',scope:['Product-focused technical training','Turning engineering knowledge into usable guidance','Attention to operating and support needs'],result:'Knowledge-transfer experience alongside product design and software development.',status:'Technical training experience'}},
];
export const projectSource=(p:Project)=>p.publicUrl||(p.linkedin?linkedin:undefined);
