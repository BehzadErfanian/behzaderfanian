export type Lang = 'fa' | 'en';
export const origin = 'https://behzaderfanian.ir';
export const phone = '989126154385';
export const projectRepo = 'https://github.com/BehzadErfanian/SadrScales-Integration';
export const path = (lang: Lang, slug = '') => `${lang === 'en' ? '/en/' : '/'}${slug ? slug.replace(/^\/+|\/+$/g, '') + '/' : ''}`;
export const whatsapp = (lang: Lang, topic = '') => `https://wa.me/${phone}?text=${encodeURIComponent(lang === 'fa' ? `سلام آقای عرفانیان، از طریق وب‌سایت شما برای مشاوره${topic ? ' در زمینهٔ «' + topic + '»' : ''} پیام می‌دهم.\nنام من:\nکسب‌وکار / سازمان:\nخلاصهٔ مسئله:\nزمان مناسب برای ارتباط:` : `Hello Behzad, I found your website and would like to discuss consulting${topic ? ' about ' + topic : ''}.\nMy name:\nBusiness / organization:\nThe challenge:\nA suitable time to connect:`)}`;

export const ui = {
  fa: {
    name: 'بهزاد عرفانیان', role: 'مشاورهٔ مدیریت، داده و فناوری',
    nav: ['دربارهٔ من', 'تجربه‌ها', 'خدمات', 'پروژه‌ها', 'بینش‌ها'],
    consulting: 'درخواست مشاوره', talk: 'شروع گفتگو در واتس‌اپ', more: 'بیشتر بخوانید',
    projects: 'مشاهدهٔ پروژه‌ها', services: 'خدمات مشاوره', home: 'خانه', menu: 'منو', close: 'بستن منو',
    skip: 'رفتن به محتوای اصلی', language: 'English', otherLang: 'en',
    eyebrow: 'مدیریت · داده · فناوری', hero: ['از داده تا تصمیم،', 'از تصمیم تا تحول.'],
    intro: 'به کسب‌وکارها کمک می‌کنم با پیوند مدیریت، تحلیل داده و فناوری، مسئله‌های واقعی را روشن‌تر ببینند و راهکارهای عملی بسازند.',
    heroNote: 'تجربه در تولید، تحقیق و توسعه، نرم‌افزار و بهبود عملیات',
    practice: 'نگاهی یکپارچه به کسب‌وکار', practiceTitle: 'تصمیم خوب، از شناخت واقعیت شروع می‌شود.',
    practiceText: 'داشبورد، نرم‌افزار یا ابزار هوش مصنوعی زمانی ارزش دارد که به یک مسئلهٔ مشخص پاسخ دهد. نقطهٔ شروع من، شناخت فرایندها، آدم‌ها و تصمیم‌هایی است که نتیجهٔ کسب‌وکار را شکل می‌دهند.',
    domains: ['مدیریت و عملیات', 'تحلیل داده و هوش تجاری', 'نرم‌افزار و یکپارچه‌سازی', 'هوش مصنوعی و اتوماسیون'],
    featured: 'از کارهای عمومی', featuredTitle: 'وقتی نرم‌افزار باید در دنیای واقعی کار کند.',
    featuredText: 'یکپارچه‌سازی نرم‌افزارهای فروشگاهی و سازمانی با سیستم ترازوهای صدر؛ با قرارداد روشن داده، مستندات توسعه و توجه به قابلیت اطمینان.',
    featuredLink: 'بررسی پروژهٔ Sadr Scales Integration',
    serviceIntro: 'از مسئلهٔ کسب‌وکار شروع کنیم.', serviceText: 'هر همکاری با روشن‌کردن نیاز، محدوده و خروجی مورد انتظار آغاز می‌شود. این حوزه‌ها نقطهٔ شروع گفتگو هستند.',
    methodLabel: 'روش همکاری', methodTitle: 'از شناخت مسئله تا اقدام قابل پیگیری',
    steps: [['شناخت', 'دربارهٔ وضعیت فعلی، تصمیم‌های مهم و محدودیت‌های کسب‌وکار صحبت می‌کنیم.'], ['تعریف مسیر', 'اولویت‌ها، محدودهٔ کار و خروجی مورد انتظار را مشخص می‌کنیم.'], ['اجرا و بازبینی', 'راهکار را متناسب با شرایط واقعی پیش می‌بریم و نتیجه را بازبینی می‌کنیم.']],
    ctaTitle: 'مسئله‌ای دارید که باید روشن‌تر شود؟', ctaText: 'از کسب‌وکار و چالش خود بنویسید. در گفتگوی اولیه، امکان همکاری و قدم بعدی را بررسی می‌کنیم.',
    ctaNote: 'پیام در واتس‌اپ آماده می‌شود؛ ارسال آن با شماست.',
    footerLine: 'مدیریت، داده و فناوری؛ برای حل مسئله‌های واقعی.',
    rights: 'تمام حقوق محفوظ است.', privacy: 'حریم خصوصی', resume: 'رزومهٔ قابل چاپ',
    source: 'مشاهدهٔ منبع عمومی', related: 'گفتگو دربارهٔ این موضوع',
    servicePageTitle: 'چه مسئله‌ای را می‌خواهید حل کنید؟', servicePageText: 'خدماتی برای پیوند تصمیم‌های مدیریتی با داده، فرایند و فناوری؛ متناسب با نیاز و ظرفیت سازمان.',
    problem: 'چه زمانی این خدمت مفید است؟', approach: 'رویکرد همکاری', deliverables: 'خروجی‌های قابل توافق',
    fit: 'برای شروع گفتگو', fitText: 'لازم نیست از ابتدا راهکار را بدانید. وضعیت فعلی، مسئله و نتیجه‌ای را که انتظار دارید توضیح دهید؛ محدوده و زمان‌بندی پس از بررسی نیاز مشخص می‌شود.',
    projectTitle: 'کار واقعی، با جزئیات قابل بررسی', projectText: 'نمونهٔ عمومی زیر امکان بررسی مستندات و رویکرد مهندسی را فراهم می‌کند. جزئیات پروژه‌های سازمانی در محدودهٔ مجاز و متناسب با موضوع همکاری قابل گفتگو است.',
    projectLabel: 'نرم‌افزار صنعتی و فروشگاهی', projectHeading: 'Sadr Scales Integration',
    projectSummary: 'ابزارها و مستندات عمومی برای اتصال نرم‌افزارهای POS، ERP و حسابداری به Sadr Scales.',
    aboutTitle: 'میان مدیریت و مهندسی، یک زبان مشترک وجود دارد: حل مسئله.',
    aboutIntro: 'من بهزاد عرفانیان هستم. تجربهٔ حرفه‌ای من ترکیبی از مدیریت عملیات، تولید، تحقیق و توسعه، توسعهٔ نرم‌افزار، تحلیل داده و بهبود فرایندهاست.',
    aboutBody: ['در بیش از ۱۴ سال فعالیت حرفه‌ای، با مسئله‌هایی در مرز کسب‌وکار و فناوری روبه‌رو بوده‌ام؛ از برنامه‌ریزی و عملکرد تولید تا سیستم‌های نرم‌افزاری و گزارش‌های مدیریتی.', 'زمینهٔ تحصیلی من در مهندسی الکترونیک، مهندسی کامپیوتر و مطالعات MBA به من کمک می‌کند تصمیم‌های فنی را در کنار نیازهای عملیاتی و منطق کسب‌وکار ببینم.', 'در کار مهندسی، قابلیت نگهداری، آزمون‌پذیری و قابل اتکا بودن سیستم مهم است. در مشاوره هم روشن‌بودن مسئله، محدودهٔ همکاری و امکان اجرای پیشنهادها را مبنا قرار می‌دهم.'],
    principlesTitle: 'اصول کاری من', principles: [['مسئله پیش از ابزار', 'انتخاب فناوری باید از نیاز واقعی و محدودیت‌های اجرا پیروی کند.'], ['تصمیم بر پایهٔ داده', 'شاخص‌ها و گزارش‌ها باید به یک تصمیم یا اقدام مشخص متصل باشند.'], ['راهکار قابل نگهداری', 'مستندات، انتقال دانش و سادگی اجرا بخشی از کیفیت راهکارند.']],
    experienceTitle: 'تجربه‌هایی که به هم متصل می‌شوند', experienceIntro: 'مسیر حرفه‌ای من از ترکیب مدیریت و مهندسی شکل گرفته است. در اینجا حوزه‌های تجربه را مرور می‌کنید.',
    experience: [
      ['عملیات و تولید', 'مدیریت تولید، برنامه‌ریزی، پیگیری عملکرد و بهبود فرایندها؛ با توجه به ارتباط میان نیروی انسانی، ظرفیت و جریان کار.', ['Production', 'Planning', 'Process']],
      ['تحقیق و توسعه و نرم‌افزار', 'فعالیت در تحقیق و توسعه، توسعهٔ سیستم‌های صنعتی و فروشگاهی، ارتباط نرم‌افزار و سخت‌افزار و یکپارچه‌سازی سیستم‌ها.', ['C# / .NET', 'SQL Server', 'Device Integration']],
      ['داده و هوش تجاری', 'تحلیل داده، طراحی شاخص‌های عملکرد و داشبوردهای مدیریتی برای روشن‌تر شدن وضعیت و پشتیبانی از تصمیم‌گیری.', ['Python', 'R', 'Power BI']],
      ['تحول دیجیتال و توسعهٔ تیم', 'پیوند نیازهای کسب‌وکار با فناوری، استانداردسازی روش‌ها، آموزش و توجه به مسئولیت‌پذیری و رشد تیم.', ['Digital Transformation', 'Training', 'SOP']],
    ],
    insightsTitle: 'یادداشت‌هایی برای تصمیم‌های بهتر', insightsIntro: 'راهنماهای کوتاه و کاربردی دربارهٔ داده، عملیات و انتخاب فناوری در کسب‌وکار.',
    consultingTitle: 'اول دربارهٔ مسئله صحبت کنیم.', consultingIntro: 'برای بررسی امکان مشاوره، آموزش یا همکاری، خلاصه‌ای از وضعیت کسب‌وکار و نیازتان را در واتس‌اپ ارسال کنید.',
    beforeTitle: 'در پیام خود چه بنویسید؟', before: ['نام و حوزهٔ فعالیت کسب‌وکار', 'مهم‌ترین مسئله یا تصمیم پیش رو', 'وضعیت فعلی و اقدام‌هایی که انجام داده‌اید', 'خروجی مورد انتظار و محدودیت زمانی احتمالی'],
    afterTitle: 'بعد از پیام چه اتفاقی می‌افتد؟', afterText: 'ابتدا موضوع و تناسب آن با حوزهٔ فعالیت من بررسی می‌شود. سپس دربارهٔ اطلاعات تکمیلی، جلسهٔ احتمالی و محدودهٔ همکاری توافق می‌کنیم. زمان، هزینه و تعهدات همکاری پس از روشن‌شدن نیاز مشخص خواهند شد.',
    preview: 'پیش‌نمایش پیام', copy: 'کپی شمارهٔ واتس‌اپ', copied: 'شماره کپی شد', copyFail: 'شماره را از متن پایین کپی کنید',
    privacyTitle: 'حریم خصوصی و ارتباط', privacyText: ['این سایت برای معرفی فعالیت حرفه‌ای و خدمات مشاوره است. فرم آماده‌سازی پیام واتس‌اپ فقط در مرورگر کار می‌کند؛ سایت حساب کاربری، پایگاه دادهٔ ثبت درخواست یا سامانهٔ دریافت اطلاعات فرم ندارد.', 'با انتخاب دکمهٔ واتس‌اپ، متن آماده شامل اطلاعاتی که وارد کرده‌اید به سرویس WhatsApp منتقل می‌شود. پیام گفتگو فقط پس از انتخاب ارسال توسط شما در آن سرویس ارسال می‌شود. اطلاعات گفتگو تابع شرایط و سیاست‌های همان سرویس است.', 'در نسخهٔ فعلی، ابزار تحلیل رفتار یا رهگیری تبلیغاتی در سایت نصب نشده است. میزبان سایت ممکن است اطلاعات فنی درخواست‌ها را طبق سیاست‌های خود پردازش کند.', 'برای شروع گفتگو، خلاصهٔ مسئله کافی است. اطلاعات محرمانه، دادهٔ مشتریان و دسترسی سیستم‌ها را در پیام اولیه ارسال نکنید.'],
    notFound: 'این صفحه پیدا نشد.', notFoundText: 'ممکن است آدرس تغییر کرده باشد. از صفحهٔ اصلی یا خدمات ادامه دهید.',
    print: 'چاپ یا ذخیره به‌صورت PDF', resumeTitle: 'نمایهٔ حرفه‌ای',
  },
  en: {
    name: 'Behzad Erfanian', role: 'Management, Data & Technology Consulting',
    nav: ['About', 'Experience', 'Services', 'Projects', 'Insights'],
    consulting: 'Discuss your challenge', talk: 'Start a WhatsApp conversation', more: 'Read more',
    projects: 'Explore the work', services: 'Consulting services', home: 'Home', menu: 'Menu', close: 'Close menu',
    skip: 'Skip to main content', language: 'فارسی', otherLang: 'fa',
    eyebrow: 'MANAGEMENT · DATA · TECHNOLOGY', hero: ['From data to decisions.', 'From decisions to transformation.'],
    intro: 'I help businesses connect management, data and technology to understand real challenges and build practical solutions.',
    heroNote: 'Experience across manufacturing, R&D, software and operations',
    practice: 'A connected view of business', practiceTitle: 'Better decisions start with understanding reality.',
    practiceText: 'A dashboard, an application or an AI tool creates value when it answers a specific need. I start with the processes, people and decisions that shape business performance.',
    domains: ['Management & operations', 'Data analytics & BI', 'Software & integration', 'AI & automation'],
    featured: 'Selected public work', featuredTitle: 'Software that has to work in the real world.',
    featuredText: 'Connecting retail and enterprise applications to Sadr Scales, with a clear data contract, developer documentation and attention to reliability.',
    featuredLink: 'Explore Sadr Scales Integration',
    serviceIntro: 'Start with the business challenge.', serviceText: 'Every engagement begins by clarifying the need, scope and expected deliverables. These areas are starting points for a conversation.',
    methodLabel: 'Working together', methodTitle: 'From understanding to a practical next step',
    steps: [['Understand', 'Discuss the current situation, important decisions and business constraints.'], ['Define', 'Agree on priorities, scope and the deliverables that matter.'], ['Act & review', 'Develop an approach that fits real operating conditions, then review the result.']],
    ctaTitle: 'A challenge worth looking at more closely?', ctaText: 'Tell me about your business and the problem you are facing. We can explore whether working together makes sense and agree on the next step.',
    ctaNote: 'WhatsApp opens with a draft message. You choose when to send it.',
    footerLine: 'Management, data and technology for real business challenges.',
    rights: 'All rights reserved.', privacy: 'Privacy', resume: 'Printable profile',
    source: 'Explore the public source', related: 'Discuss this topic',
    servicePageTitle: 'What would you like to improve?', servicePageText: 'Consulting that connects management decisions with data, processes and technology, shaped around your organization’s needs and capacity.',
    problem: 'When this can help', approach: 'How we can approach it', deliverables: 'Potential deliverables',
    fit: 'Starting the conversation', fitText: 'You do not need to know the solution already. Describe the current situation, the challenge and the outcome you need. Scope and timing are agreed after reviewing your needs.',
    projectTitle: 'Real work you can examine', projectText: 'This public project provides a closer look at the documentation and engineering approach. Organizational project details can be discussed where sharing is permitted and relevant.',
    projectLabel: 'Industrial & retail software', projectHeading: 'Sadr Scales Integration',
    projectSummary: 'Public tools and documentation for connecting POS, ERP and accounting software to Sadr Scales.',
    aboutTitle: 'Management and engineering share a common language: solving problems.',
    aboutIntro: 'I’m Behzad Erfanian. My professional background combines operations management, manufacturing, R&D, software development, data analytics and process improvement.',
    aboutBody: ['Over more than 14 years of professional experience, I have worked on challenges at the intersection of business and technology, from production planning and performance to software systems and management reporting.', 'My educational background spans Electronics Engineering, Computer Engineering and MBA studies. It helps me consider technical decisions alongside operating needs and business strategy.', 'In engineering, I value maintainability, testability and reliability. In consulting, I focus on a clear problem, an agreed scope and recommendations that can be put into practice.'],
    principlesTitle: 'Principles behind the work', principles: [['The problem comes first', 'Technology choices should follow the actual need and operating constraints.'], ['Data tied to decisions', 'Metrics and reporting should support a specific decision or action.'], ['Solutions people can maintain', 'Documentation, knowledge transfer and practical simplicity are part of quality.']],
    experienceTitle: 'Experience that connects disciplines', experienceIntro: 'My professional background brings management and engineering together. These are the main areas of that experience.',
    experience: [
      ['Operations & manufacturing', 'Production management, planning, performance follow-up and process improvement, considering people, capacity and the flow of work.', ['Production', 'Planning', 'Process']],
      ['R&D & software engineering', 'Research and development, industrial and retail systems, software/hardware communication and systems integration.', ['C# / .NET', 'SQL Server', 'Device Integration']],
      ['Data analytics & business intelligence', 'Data analysis, performance indicators and management dashboards to make business conditions clearer and support decisions.', ['Python', 'R', 'Power BI']],
      ['Digital transformation & people', 'Connecting business needs to technology, standardizing working practices, training and supporting team accountability and growth.', ['Digital Transformation', 'Training', 'SOP']],
    ],
    insightsTitle: 'Notes for better decisions', insightsIntro: 'Practical guides to data, operations and technology choices in business.',
    consultingTitle: 'Let’s start with the challenge.', consultingIntro: 'For consulting, training or collaboration, send a short description of your business and what you need through WhatsApp.',
    beforeTitle: 'What to include', before: ['Your name and the type of business', 'The main challenge or decision ahead', 'The current situation and what you have tried', 'Your expected outcome and any timing constraints'],
    afterTitle: 'What happens next?', afterText: 'I review the topic and whether it fits my areas of work. We can then agree on any further information, a possible meeting and the scope of an engagement. Timing, fees and commitments are discussed once the need is clear.',
    preview: 'Message preview', copy: 'Copy WhatsApp number', copied: 'Number copied', copyFail: 'Please copy the number shown below',
    privacyTitle: 'Privacy & contact', privacyText: ['This website introduces my professional work and consulting services. Its WhatsApp message preparation form works in the browser only; the site has no inquiry database, account system or form-data receiving endpoint.', 'Choosing a WhatsApp button passes the prepared text, including any details you entered, to WhatsApp. The chat message is sent only after you choose to send it in that service. Conversations are subject to that service’s terms and privacy policies.', 'No behavioral analytics or advertising tracking tools are installed in this version. The hosting provider may process technical request information under its own policies.', 'A short description is enough to begin. Please do not include confidential information, customer data or system credentials in the initial message.'],
    notFound: 'This page could not be found.', notFoundText: 'The address may have changed. Continue from the home page or explore the services.',
    print: 'Print or save as PDF', resumeTitle: 'Professional profile',
  },
};

Object.assign(ui.fa, {
  role:'طراحی محصول، فناوری و مدیریت اجرا',
  nav:['دربارهٔ من','تجربه‌ها','خدمات','پروژه‌ها','بینش‌ها','یادگیری'],
  eyebrow:'محصول · مهندسی · داده · مدیریت',
  hero:['از ایده تا محصول،','از داده تا تصمیم.'],
  intro:'از طراحی ترازو، برد الکترونیکی و فریمور تا توسعهٔ نرم‌افزار، تحلیل داده و مدیریت عملیات؛ فناوری را به نیاز واقعی کسب‌وکار وصل می‌کنم.',
  heroNote:'طراحی محصول · الکترونیک و فریمور · نرم‌افزار · داده و مدیریت',
  domains:['محصول و الکترونیک','نرم‌افزار و یکپارچه‌سازی','داده و بازاریابی','مدیریت و اجرای پروژه'],
  practice:'از طراحی تا اجرا',practiceTitle:'یک نگاه پیوسته به محصول و کسب‌وکار.',
  practiceText:'مسیر حرفه‌ای من از تحقیق و توسعهٔ ترازو، طراحی برد و برنامه‌نویسی میکروکنترلر تا نرم‌افزارهای فروشگاهی، سیستم‌های سازمانی و مدیریت عملیات ادامه دارد. تحلیل داده و بازاریابی هم بخشی از همین مسیرند: شناخت مسئله، ساخت راهکار و همراهی با اجرا.',
  projectTitle:'پروژه‌هایی در مرز محصول، فناوری و کسب‌وکار',
  projectText:'از محصول فیزیکی و الکترونیک تا نرم‌افزار، سیستم‌های سازمانی، ابزارهای آزمایش و پروژه‌های داده و بازاریابی. این مجموعه هم پروژه‌های مشخص و هم حوزه‌های اجرایی مستمر را نشان می‌دهد؛ وضعیت هر مورد در معرفی آن آمده است.',
  aboutTitle:'محصول می‌سازم، سیستم توسعه می‌دهم و اجرای کار را دنبال می‌کنم.',
  aboutIntro:'من بهزاد عرفانیان هستم؛ مدیر و مهندس با تجربهٔ طراحی محصول ترازو، برد الکترونیکی و فریمور، توسعهٔ نرم‌افزار، تحلیل داده و مدیریت عملیات و بازاریابی.',
  aboutBody:[
    'از سال ۲۰۱۱ در تحقیق و توسعهٔ توزین صدر فعالیت کرده‌ام: طراحی و بهبود محصول، طراحی PCB، برنامه‌نویسی میکروکنترلر و توسعهٔ نرم‌افزار شبکهٔ ترازو. این مسیر به مسئولیت‌های فناوری و تحلیل داده و سپس مدیریت ارشد عملیات رسیده است.',
    'در کنار پروژه‌های مهندسی، تجربهٔ تحلیل داده و مشاورهٔ بازاریابی داده‌محور، مدیریت دیجیتال مارکتینگ نواخودرو و تحلیل دادهٔ مصرف‌کننده در پیکاپک را دارم. برای من، مهندسی و مدیریت دو بخش از یک مسیر حل مسئله‌اند.',
    'پایهٔ تحصیلی من الکترونیک و مهندسی نرم‌افزار است و مسیر یادگیری‌ام با MBA، کارشناسی ارشد هوش مصنوعی، دورهٔ جامع علم داده و آموزش‌های تخصصی ادامه پیدا کرده است. دورهٔ MBA اجرایی و دورهٔ جامع علم دادهٔ دانشگاه تهران را به پایان رسانده‌ام؛ جزئیات تحصیلات و گواهی‌ها در صفحهٔ یادگیری آمده است.',
    'در پروژه‌ها از شناخت نیاز و طراحی راهکار تا پیاده‌سازی، مستندسازی، آزمون و انتقال دانش مشارکت می‌کنم. توجه به شرایط واقعی تولید، استفاده و پشتیبانی، بخش مهمی از این نگاه است.',
  ],
  experienceTitle:'مسیر حرفه‌ای از تحقیق و توسعه تا رهبری اجرا',
  experienceIntro:'نقش‌های مهندسی، داده، بازاریابی و مدیریت در مسیر من به هم متصل بوده‌اند. این سوابق با تاریخ و مسئولیت‌های ثبت‌شده در لینکدین ارائه می‌شوند.',
  footerLine:'محصول، مهندسی، داده و مدیریت؛ از ایده تا اجرا.',
});
Object.assign(ui.en, {
  role:'Product, Technology & Operations Leadership',
  nav:['About','Experience','Services','Projects','Insights','Learning'],
  eyebrow:'PRODUCT · ENGINEERING · DATA · LEADERSHIP',
  hero:['From ideas to products.','From data to decisions.'],
  intro:'I connect technology with real business needs, from scale product design, electronics and firmware to software, data analysis and operations leadership.',
  heroNote:'Product design · Electronics & firmware · Software · Data & management',
  domains:['Product & electronics','Software & integration','Data & marketing','Project delivery & operations'],
  practice:'From design to delivery',practiceTitle:'A connected view of products and business.',
  practiceText:'My work spans scale R&D, PCB design and microcontroller programming, retail software, business systems and operations leadership. Data and marketing are part of the same journey: understand the problem, build a solution and work through delivery.',
  projectTitle:'Projects connecting products, technology and business',
  projectText:'Physical products and electronics, software, business systems, engineering laboratories, data and marketing work. This portfolio includes specific projects and continuing areas of practice, with the status of each made explicit.',
  aboutTitle:'I build products, develop systems and follow through on delivery.',
  aboutIntro:'I’m Behzad Erfanian, an engineer and leader with experience in scale product design, PCBs and firmware, software development, data analysis, operations and marketing.',
  aboutBody:[
    'My R&D work at Tozin Sadr began in 2011, spanning product design and improvement, PCB design, microcontroller programming and networked scale software. This developed into technology and data responsibilities, followed by executive operations leadership.',
    'Alongside engineering, I have worked in data analysis and data-driven marketing consulting, led digital marketing at Navakhodro, and analyzed consumer data at PikaPak. Engineering and management are connected parts of how I approach problems.',
    'My educational foundation is electronics and software engineering. My learning path also includes MBA studies, a master’s program in AI, a comprehensive data science course and specialist training. I have completed the executive MBA program and the University of Tehran comprehensive data science course; education and certificate details appear on the learning page.',
    'My project work connects needs analysis and design with implementation, documentation, validation and knowledge transfer. Real production, operating and support conditions are central to that perspective.',
  ],
  experienceTitle:'From R&D to technology and operations leadership',
  experienceIntro:'Engineering, data, marketing and management roles connect throughout my professional journey. These entries reflect the dates and responsibilities recorded on LinkedIn.',
  footerLine:'Products, engineering, data and leadership. From idea to delivery.',
});


// Phase 1: advisory positioning. Preserve the established bilingual brand slogan and experience history.
Object.assign(ui.fa, {
  "role": "مشاوره مدیریت، سیستم‌سازی و فناوری",
  "eyebrow": "مشاوره مبتنی بر تجربه اجرایی",
  "intro": "به مدیران کسب‌وکارهای کوچک و متوسط کمک می‌کنم مسئله‌هایشان را بشناسند، فرایندها را سامان دهند، راهکار و پیمانکار مناسب انتخاب کنند و با اطمینان بیشتری مسیر اجرا را پیش ببرند.",
  "heroNote": "تجربه عملی از کارشناسی و مهندسی تا مدیریت پروژه و عملیات سازمانی",
  "practice": "از تجربه اجرایی تا مشاوره",
  "practiceTitle": "تجربه یک مدیر اجرایی، در کنار کسب‌وکار شما.",
  "practiceText": "سال‌ها در سطوح مختلف کسب‌وکار، از طراحی محصول و کار مهندسی تا مدیریت تیم، نرم‌افزار، داده، بازاریابی و عملیات کار کرده‌ام. امروز این تجربه را در اختیار مدیرانی می‌گذارم که می‌خواهند ساختارمندتر کار کنند، از وابستگی به افراد بکاهند یا برای یک تصمیم تخصصی همراهی باتجربه داشته باشند. برای شروع لازم نیست راهکار را بدانید.",
  "domains": [
    "شناخت مسئله",
    "سیستم‌سازی",
    "انتخاب راهکار و پیمانکار",
    "بهبود عملکرد"
  ],
  "serviceIntro": "کسب‌وکار شما به چه کمکی نیاز دارد؟",
  "serviceText": "از یک تصمیم یا مسئله مشخص تا آغاز سیستم‌سازی، متناسب با اندازه، منابع و مرحله رشد کسب‌وکار. لازم نیست یک پروژه بزرگ تعریف کنید.",
  "servicePageTitle": "از مسئله کسب‌وکار تا راهکار قابل اجرا",
  "servicePageText": "برای مدیران کسب‌وکارهای کوچک و متوسط؛ از شناخت ریشه مشکل و طراحی فرایند تا انتخاب پیمانکار، نرم‌افزار، بازاریابی و بهبود عملیات. همکاری می‌تواند محدود به یک تصمیم یا همراهی در یک پروژه باشد.",
  "methodTitle": "از شناخت مسئله تا اجرای متناسب و بهبود",
  "steps": [
    [
      "شناخت",
      "وضعیت واقعی کسب‌وکار، افراد، اهداف و محدودیت‌ها را بررسی می‌کنیم."
    ],
    [
      "عارضه‌یابی",
      "مسئله، ریشه‌های احتمالی و اولویت‌های اقدام را روشن می‌کنیم."
    ],
    [
      "طراحی",
      "راهکار متناسب با اندازه، بودجه و ظرفیت سازمان را انتخاب و طراحی می‌کنیم."
    ],
    [
      "همراهی در اجرا",
      "طبق توافق، در اجرا مشارکت می‌کنم یا از سمت کارفرما بر کار تیم اجرایی نظارت می‌کنم."
    ],
    [
      "آموزش",
      "در صورت نیاز، کارکنان را برای استفاده و نگهداری مستقل از راهکار توانمند می‌کنیم."
    ],
    [
      "بهبود",
      "خروجی و نتایج قابل سنجش را بررسی و مسیر اصلاح را مشخص می‌کنیم."
    ]
  ],
  "ctaTitle": "برای تصمیم‌های تخصصی کسب‌وکارتان تنها نباشید.",
  "ctaText": "چه بخواهید سیستم‌سازی را شروع کنید، چه برای انتخاب نرم‌افزار، طراحی سایت یا یافتن ریشه یک مشکل به کمک نیاز داشته باشید، درباره همان مسئله صحبت کنیم.",
  "fitText": "برای شروع، شناخت کامل مسئله یا تصمیم درباره ابزار لازم نیست. حتی یک سؤال مشخص، بررسی یک پیشنهاد پیمانکار یا انتخاب یک نرم‌افزار می‌تواند موضوع همکاری باشد. محدوده، هزینه و خروجی پس از بررسی و توافق مشخص می‌شود.",
  "aboutTitle": "از تجربه اجرایی تا مشاوره کسب‌وکار",
  "aboutIntro": "من بهزاد عرفانیان هستم؛ مدیر و مهندسی که مسائل کسب‌وکار را در عمل، از سطح کارشناسی و طراحی محصول تا مدیریت تیم، فناوری و عملیات تجربه کرده‌ام. تمرکز مشاوره‌ای من کمک به کسب‌وکارهای کوچک و متوسط برای حل مسئله و شروع سیستم‌سازی است.",
  "principles": [
    [
      "مسئله پیش از ابزار",
      "راهکار باید از نیاز واقعی، اندازه و منابع سازمان شروع شود؛ نه از فروش یک ابزار یا فناوری."
    ],
    [
      "اجرا در کنار کارفرما",
      "بنا بر نیاز، در طراحی راهکار، انتخاب پیمانکار، نظارت و آموزش همراه می‌شوم؛ لازم نیست خودم مجری باشم."
    ],
    [
      "تصمیم مستند و بهبود",
      "داده، معیار پذیرش، انتقال دانش و بازبینی نتایج را در محدوده همکاری در نظر می‌گیرم."
    ]
  ],
  "consultingTitle": "یک مسئله یا تصمیم پیش رو دارید؟",
  "consultingIntro": "حتی اگر نمی‌دانید ریشه مشکل کجاست یا صرفاً می‌خواهید یک پیمانکار برای طراحی سایت، خرید نرم‌افزار یا بازاریابی انتخاب کنید، می‌توانیم از همان موضوع شروع کنیم. لازم نیست مدیر فناوری یا تیم تخصصی تمام‌وقت داشته باشید.",
  "before": [
    "نام و حوزه فعالیت کسب‌وکار و در صورت تمایل اندازه مجموعه",
    "مسئله، تصمیم یا پروژه‌ای که در پیش دارید",
    "وضعیت فعلی و اقدام‌ها یا پیشنهادهای موجود",
    "نتیجه مورد انتظار و محدودیت بودجه یا زمان، در صورت مشخص بودن"
  ],
  "afterText": "ابتدا مسئله و تناسب آن با حوزه تجربه من را بررسی می‌کنیم. سپس درباره نوع همراهی، اطلاعات لازم، خروجی، زمان و هزینه توافق می‌کنیم. ممکن است یک مشاوره موردی کافی باشد یا به طراحی فرایند، انتخاب راهکار، نظارت بر پیمانکار یا همراهی مستمر نیاز باشد. تصمیم نهایی و تعهدات پس از توافق شما مشخص می‌شوند.",
  "footerLine": "مشاوره مبتنی بر تجربه اجرایی؛ مدیریت، داده و فناوری در خدمت کسب‌وکار."
});
Object.assign(ui.en, {
  "role": "Management, Business Systems & Technology Advisory",
  "eyebrow": "CONSULTING GROUNDED IN PRACTICAL EXPERIENCE",
  "intro": "I help small and medium-sized businesses understand their challenges, organize processes, choose suitable solutions and suppliers, and move toward practical implementation.",
  "heroNote": "Hands-on experience from engineering and specialist roles to project and operations leadership",
  "practice": "From delivery experience to advisory",
  "practiceTitle": "Executive experience, on your side.",
  "practiceText": "I have worked across real business functions, from product design and engineering to team leadership, software, data, marketing and operations. Today I bring that experience to owners who want more structured operations, less dependence on individuals or experienced support with a specialist decision. You do not need to know the solution before we start.",
  "domains": [
    "Understand the problem",
    "Build business systems",
    "Choose solutions & suppliers",
    "Improve performance"
  ],
  "serviceIntro": "Where does your business need support?",
  "serviceText": "From a specific decision or challenge to getting started with business systems, shaped around your size, resources and stage of growth. You do not need a large project to get started.",
  "servicePageTitle": "From business challenges to practical solutions",
  "servicePageText": "For owners and managers of small and medium-sized businesses: identify the root of a problem, design processes, select suppliers or software, improve marketing and operations. Support can be limited to one decision or extend across a project.",
  "methodTitle": "From understanding to practical delivery and improvement",
  "steps": [
    [
      "Understand",
      "Review the actual business situation, people, goals and constraints."
    ],
    [
      "Diagnose",
      "Clarify the problem, possible root causes and priorities for action."
    ],
    [
      "Design",
      "Select and design a solution suited to the organization's size, budget and capacity."
    ],
    [
      "Support delivery",
      "Within the agreed scope, contribute to implementation or oversee the delivery team on the client's side."
    ],
    [
      "Enable",
      "Where needed, help staff use and maintain the solution independently."
    ],
    [
      "Improve",
      "Review deliverables and measurable results, then identify refinements."
    ]
  ],
  "ctaTitle": "Experienced support for your business decisions.",
  "ctaText": "Whether you want to start systemizing your business, select software, commission a website or understand the root of a problem, let's start with that challenge.",
  "fitText": "You do not need to know the full problem or choose a tool in advance. A specific question, supplier proposal or software decision can be enough. Scope, fees and deliverables are agreed after reviewing your needs.",
  "aboutTitle": "From hands-on delivery to business advisory",
  "aboutIntro": "I’m Behzad Erfanian, an engineer and manager who has experienced business challenges in practice, from specialist and product design roles to team, technology and operations leadership. My advisory focus is helping small and medium-sized businesses solve problems and begin building business systems.",
  "principles": [
    [
      "Problem before tools",
      "Solutions should start with the organization's real needs, size and resources, not with selling a particular tool."
    ],
    [
      "On the client's side",
      "Depending on the need, I can support solution design, supplier selection, oversight and training without having to be the delivery contractor."
    ],
    [
      "Evidence and improvement",
      "Within the agreed scope, I consider data, acceptance criteria, knowledge transfer and review of outcomes."
    ]
  ],
  "consultingTitle": "A business challenge or decision ahead?",
  "consultingIntro": "Even if you do not know the root cause yet, or simply need to choose a website developer, software provider or marketing partner, we can begin there. You do not need a full-time technology manager or specialist team.",
  "before": [
    "Your business name, activity and, if you wish, organization size",
    "The problem, decision or project ahead",
    "Current situation and any previous actions or proposals",
    "Expected outcome and any known budget or time constraints"
  ],
  "afterText": "We first review the issue and how it fits my experience. Then we agree on the type of support, information needed, deliverables, timing and fees. A focused consultation may be enough, or the work may involve process design, solution selection, contractor oversight or ongoing advisory. Final decisions and commitments are agreed with you.",
  "footerLine": "Practical experience behind business advisory — management, data and technology."
});
ui.fa.aboutBody.push(...["در حدود ۱۲ تا ۱۳ سال همکاری با پیمانکاران، تأمین‌کنندگان و متخصصان بیرونی در توزین صدر، تجربه خرید و تأمین، طراحی، فناوری، بازاریابی و جذب نیرو را از سمت کارفرما به دست آورده‌ام. می‌توانم در انتخاب راهکار، بررسی پیشنهادها، مذاکره و نظارت بر اجرا همراه مدیر باشم؛ حتی اگر اجرای پروژه را تیم دیگری بر عهده داشته باشد.","برای کسب‌وکارهای کوچک، راهکار همیشه خرید نرم‌افزار یا اجرای یک پروژه بزرگ نیست. گاهی روشن کردن یک مسئولیت، اصلاح یک فرایند یا ارزیابی یک پیشنهاد کافی است. هدف من کمک به تصمیم و اجرای متناسب با منابع و شرایط واقعی کسب‌وکار است."]);
ui.en.aboutBody.push(...["Over roughly 12 to 13 years of working with contractors, suppliers and external specialists at Tozin Sadr, I have gained client-side experience across procurement, design, technology, marketing and recruitment. I can help owners assess solutions and proposals, negotiate and oversee delivery even when another team carries out the work.","For a small business, the answer is not always buying software or commissioning a large project. Clarifying a responsibility, improving a process or reviewing a proposal may be enough. My aim is to support decisions and delivery that fit the business's actual resources and circumstances."]);

export const services = [
  {"slug":"client-side-advisory","tag":"CLIENT-SIDE ADVISORY","fa":{"title":"انتخاب پیمانکار و نمایندگی تخصصی کارفرما","summary":"برای طراحی سایت، انتخاب نرم‌افزار یا خدمات تخصصی، در سمت شما می‌مانم؛ از نیازسنجی و مذاکره تا نظارت بر اجرا و تحویل.","problems":["می‌دانید به وب‌سایت، نرم‌افزار، CRM یا خدمات بازاریابی نیاز دارید، اما نمی‌دانید با چه تیمی قرارداد ببندید.","پیشنهادهای پیمانکاران متفاوت‌اند و مقایسه کیفیت، محدوده و هزینه برایتان دشوار است.","برای مذاکره، ارزیابی خروجی یا پیگیری پروژه به یک همراه تخصصی در سمت کارفرما نیاز دارید."],"approach":"ابتدا نیاز و بودجه را روشن می‌کنیم. در محدوده تخصص و اختیار توافق‌شده، تیم‌های مناسب را شناسایی یا معرفی می‌کنم، پیشنهادها را بررسی می‌کنم و از سمت کارفرما در مذاکره و نظارت بر پیشرفت، کیفیت و تحویل مشارکت می‌کنم. لزوماً مجری پروژه نیستم؛ تصمیم نهایی و امضای قرارداد با شماست.","outputs":["شرح نیازمندی و محدوده کار متناسب با پروژه","ارزیابی و مقایسه فنی، مالی و اجرایی پیشنهادها و معیارهای انتخاب","همراهی در مذاکره و بررسی اجرایی محدوده و معیار پذیرش","گزارش پیشرفت، بررسی خروجی و چک‌لیست تحویل در صورت توافق"]},"en":{"title":"Supplier selection & client-side project advisory","summary":"For a website, software or specialist service, I work on your side, from requirements and negotiation to delivery oversight and handover.","problems":["You know you need a website, software, CRM or marketing support but are unsure which team to contract.","Supplier proposals differ and comparing quality, scope and costs is difficult.","You need experienced client-side support with negotiations, deliverable reviews or project follow-up."],"approach":"We clarify requirements and budget first. Within my expertise and agreed authority, I can identify or introduce suitable teams, review proposals, and support negotiations and oversight of progress, quality and handover on your side. I do not have to be the delivery contractor; final decisions and contract signing remain with you.","outputs":["Requirements brief and scope suited to the project","Technical, commercial and delivery proposal comparison and selection criteria","Negotiation support and operational review of scope and acceptance criteria","Progress reporting, deliverable review and handover checklist if agreed"]}},
  { slug: 'operations', tag: 'OPERATIONS', fa: {title:'مدیریت و بهبود عملیات', summary:'شفافیت در فرایندها، برنامه‌ریزی و پیگیری عملکرد تولید و عملیات.', problems:['اولویت‌های عملیاتی روشن نیست یا پیگیری نمی‌شود.', 'بین برنامه‌ریزی، ظرفیت و اجرای روزانه فاصله وجود دارد.', 'گلوگاه‌ها و اتلاف‌های فرایند نیاز به بررسی دارند.'], approach:'وضعیت موجود و جریان کار را بررسی می‌کنیم، نقاط بحرانی را مشخص می‌کنیم و اقدامات بهبود را با مسئول و شاخص پیگیری تعریف می‌کنیم.', outputs:['نقشهٔ فرایند و فهرست مسائل اولویت‌دار', 'چارچوب پیگیری عملکرد و اقدامات اصلاحی', 'پیشنهاد استانداردسازی روش‌های کاری']}, en:{title:'Operations & process improvement', summary:'Clearer processes, planning and performance follow-up across production and operations.', problems:['Operational priorities are unclear or hard to follow through.', 'Planning, capacity and daily execution are disconnected.', 'Bottlenecks and process waste need closer examination.'], approach:'Review the current flow of work, identify critical constraints and define improvements with owners and measures for follow-up.', outputs:['Process map and prioritized issues', 'Performance follow-up and action framework', 'Recommendations for standard working practices']}},
  { slug: 'data-bi', tag: 'DATA & BI', fa:{title:'تحلیل داده و هوش تجاری', summary:'تبدیل داده‌های پراکنده به شاخص‌ها و گزارش‌های قابل استفاده برای مدیریت.', problems:['گزارش‌ها زیادند، اما تصمیم بعدی روشن نیست.', 'تعریف شاخص‌ها بین تیم‌ها متفاوت است.', 'داده‌ها پراکنده‌اند یا کیفیت آن‌ها مشخص نیست.'], approach:'از تصمیم‌های مهم شروع می‌کنیم، شاخص و منبع داده را تعریف می‌کنیم و ساختار گزارش یا داشبورد را متناسب با استفادهٔ واقعی طراحی می‌کنیم.', outputs:['چارچوب KPI و تعریف شاخص‌ها', 'ارزیابی منابع و کیفیت داده', 'طرح داشبورد و گزارش مدیریتی']}, en:{title:'Data analytics & business intelligence', summary:'Turn fragmented data into metrics and reporting that managers can use.', problems:['There are many reports but the next action is unclear.', 'Teams use different definitions of the same metric.', 'Data is fragmented or its quality is uncertain.'], approach:'Start with the decisions that matter, define metrics and sources, then design reporting or dashboards around actual use.', outputs:['KPI framework and metric definitions', 'Data source and quality assessment', 'Dashboard and management reporting design']}},
  {"slug":"software-integration","tag":"SOFTWARE","fa":{"title":"راهکارهای نرم‌افزاری و یکپارچه‌سازی","summary":"از انتخاب نرم‌افزار آماده تا سفارشی‌سازی، توسعه اختصاصی و اتصال سیستم‌ها؛ متناسب با نیاز.","problems":["نمی‌دانید نرم‌افزار آماده مناسب است یا توسعه اختصاصی لازم دارید.","داده‌ها بین نرم‌افزارها دوباره ثبت می‌شوند یا سیستم‌ها با هم ارتباط ندارند.","نیازمندی، محدوده و معیار تحویل نرم‌افزار روشن نیست."],"approach":"ابتدا مسئله و گزینه‌های آماده را بررسی می‌کنیم. در صورت نیاز، محدوده سفارشی‌سازی، توسعه یا یکپارچه‌سازی و معیارهای پذیرش را طراحی می‌کنیم؛ اجرا یا نظارت بر اجرا مطابق توافق و تخصص انجام می‌شود.","outputs":["تحلیل نیاز و مقایسه گزینه‌های آماده و اختصاصی","طرح جریان داده، محدوده توسعه یا یکپارچه‌سازی","معیار پذیرش، برنامه آزمون و راهنمای بهره‌برداری"]},"en":{"title":"Software solutions & systems integration","summary":"From selecting existing software to customization, bespoke development and integration, according to need.","problems":["You are unsure whether an existing application or custom development is appropriate.","Data is captured repeatedly or systems do not communicate.","Software requirements, scope and acceptance criteria are unclear."],"approach":"Assess the problem and existing options first. Where needed, define customization, development or integration scope and acceptance criteria. Delivery or oversight is agreed according to expertise and capacity.","outputs":["Needs analysis and comparison of existing and custom options","Data flow and development or integration scope","Acceptance criteria, test plan and operating guidance"]}},
  { slug: 'ai-automation', tag: 'AI & AUTOMATION', fa:{title:'هوش مصنوعی و اتوماسیون', summary:'انتخاب کاربردهای عملی AI و خودکارسازی متناسب با فرایند کسب‌وکار.', problems:['ایده‌های AI زیادند، اما اولویت اقتصادی روشن نیست.', 'کارهای تکراری زمان تیم را مصرف می‌کنند.', 'نیاز به بررسی امکان اجرا پیش از سرمایه‌گذاری وجود دارد.'], approach:'فرایند و نیاز را بررسی می‌کنیم، کاربردها را از نظر ارزش و امکان اجرا اولویت‌بندی می‌کنیم و برای گزینهٔ منتخب مسیر ارزیابی یا نمونهٔ اولیه تعریف می‌کنیم.', outputs:['فهرست کاربردها و اولویت‌بندی', 'طرح ارزیابی یا نمونهٔ اولیه', 'معیار سنجش کیفیت و الزامات نظارت انسانی']}, en:{title:'AI & workflow automation', summary:'Identify practical AI applications and automation that fit the business process.', problems:['AI ideas are plentiful but their business priority is unclear.', 'Repetitive work consumes team capacity.', 'Feasibility needs to be examined before a larger investment.'], approach:'Review the process and need, prioritize applications by value and feasibility, and define an evaluation or prototype for the selected option.', outputs:['Prioritized application opportunities', 'Evaluation or prototype plan', 'Quality criteria and human oversight requirements']}},
  {"slug":"digital-transformation","tag":"TRANSFORMATION","fa":{"title":"عارضه‌یابی و سیستم‌سازی سازمانی","summary":"شناخت ریشه مشکلات و طراحی فرایند، ساختار و مسئولیت‌ها برای شروع سیستم‌سازی.","problems":["کارها به حضور مدیر یا چند نفر وابسته است.","مسئولیت‌ها و روش انجام کار روشن نیست.","می‌دانید مشکلی وجود دارد اما ریشه یا اولویت آن را نمی‌دانید."],"approach":"از شناخت وضع موجود، گفتگو با افراد و بررسی فرایندها شروع می‌کنیم؛ گلوگاه‌ها و اولویت‌ها را مشخص می‌کنیم و متناسب با اندازه و ظرفیت سازمان، ساختار، مسئولیت، گردش کار و مسیر استقرار و آموزش را پیشنهاد می‌دهیم.","outputs":["ارزیابی وضع موجود و فهرست مسائل اولویت‌دار","نقشه فرایندها، نقش‌ها و مسئولیت‌ها","نقشه راه مرحله‌ای سیستم‌سازی، شاخص‌ها و آموزش"]},"en":{"title":"Business diagnosis & process design","summary":"Identify root problems and design processes, structure and responsibilities to begin building business systems.","problems":["Work depends on the owner or a few individuals.","Responsibilities and working methods are unclear.","You know there is a problem but not its root cause or priority."],"approach":"Start with the current situation, conversations with people and process review. Identify bottlenecks and priorities, then propose structure, responsibilities, workflows, rollout and training suited to the organization's size and capacity.","outputs":["Current-state assessment and prioritized issues","Process maps, roles and responsibilities","Staged business systems roadmap, metrics and training"]}},
  { slug: 'training', tag: 'TRAINING', fa:{title:'آموزش و توانمندسازی تیم', summary:'یادگیری کاربردی در داده، ابزارهای مدیریتی و استفادهٔ مسئولانه از AI.', problems:['تیم برای استفاده از گزارش‌ها یا ابزارها نیاز به آموزش دارد.', 'زبان مشترک میان تیم فنی و مدیریت شکل نگرفته است.', 'انتقال دانش باید با مسئله‌های واقعی سازمان همراه شود.'], approach:'نیاز و سطح فعلی مخاطبان را مشخص می‌کنیم و محتوای آموزشی و تمرین‌ها را متناسب با مسئله و ابزارهای مورد استفاده طراحی می‌کنیم.', outputs:['طرح آموزشی متناسب با مخاطب', 'کارگاه و تمرین‌های کاربردی', 'راهنما و پیشنهاد مسیر ادامهٔ یادگیری']}, en:{title:'Team training & enablement', summary:'Practical learning in data, management tools and responsible AI use.', problems:['The team needs support to use reporting or new tools.', 'Technical and management teams lack a shared language.', 'Knowledge transfer needs to connect with real work.'], approach:'Clarify learning needs and participants’ starting point, then tailor content and exercises to the organization’s questions and tools.', outputs:['Audience-specific learning plan', 'Practical workshops and exercises', 'Guidance for continued learning']}},
];

services.push(
  {slug:'product-electronics',tag:'PRODUCT & ELECTRONICS',fa:{title:'توسعهٔ محصول و سیستم‌های الکترونیکی',summary:'بررسی مسیر توسعهٔ محصول در پیوند نیاز کاربر، الکترونیک، فریمور و نرم‌افزار.',problems:['محصول به هماهنگی سخت‌افزار، برنامهٔ دستگاه و نرم‌افزار نیاز دارد.','میان ایدهٔ محصول و شرایط تولید و پشتیبانی فاصله وجود دارد.','تیم برای تعریف محدوده و اولویت‌های تحقیق و توسعه به همراهی نیاز دارد.'],approach:'کاربرد محصول، الزامات و محدودیت‌ها را روشن می‌کنیم و مسیر طراحی، نمونه‌سازی و ارزیابی را متناسب با دامنهٔ همکاری تعریف می‌کنیم.',outputs:['تعریف نیاز و محدودهٔ فنی محصول','برنامهٔ طراحی و توسعهٔ برد، فریمور یا نرم‌افزار مرتبط','معیارهای ارزیابی، مستندات و انتقال دانش']},en:{title:'Product & electronic systems development',summary:'Connect user needs, electronics, firmware and software in the product development process.',problems:['Hardware, firmware and application software need a coordinated approach.','The product idea needs to fit production and support conditions.','The team needs help clarifying R&D scope and priorities.'],approach:'Clarify use cases, requirements and constraints, then define design, prototyping and evaluation work within an agreed scope.',outputs:['Product requirements and technical scope','An electronics, firmware or related software development plan','Evaluation criteria, documentation and knowledge transfer']}},
  {"slug":"data-driven-marketing","tag":"MARKETING & GROWTH","fa":{"title":"سیستم‌سازی فروش، بازاریابی و CRM","summary":"از جذب و ثبت لید تا پیگیری فروش، مدیریت کمپین و ارزیابی عملکرد بازاریابی.","problems":["مشتریان از چند کانال وارد می‌شوند اما پیگیری منظم نیست.","CRM دارید یا قصد خرید دارید ولی فرایند فروش روشن نیست.","هزینه کمپین، سهم کانال‌ها و عملکرد فروش به‌درستی قابل پیگیری نیست."],"approach":"مسیر مشتری و کانال‌های جذب را بررسی می‌کنیم، فرایند ثبت، ارجاع و پیگیری لید و فروش را تعریف می‌کنیم و متناسب با نیاز، برای انتخاب یا استقرار CRM و سنجش عملکرد برنامه می‌ریزیم. وب‌سایت، SEO و کمپین در همین مسیر ارزیابی می‌شوند.","outputs":["نقشه مسیر مشتری و گردش کار فروش و بازاریابی","نیازمندی‌ها و برنامه انتخاب یا استقرار CRM","چارچوب سنجش کانال‌ها، کمپین و عملکرد فروش"]},"en":{"title":"Sales, marketing systems & CRM","summary":"Connect lead capture, sales follow-up, campaign management and marketing performance.","problems":["Customers arrive through several channels but follow-up is inconsistent.","You have or plan to buy CRM but sales processes are unclear.","Campaign spending, channel contributions and sales performance are hard to track."],"approach":"Review the customer journey and acquisition channels, define lead capture, assignment and sales follow-up, and plan CRM selection or rollout and performance measurement according to need. Website, SEO and campaigns are assessed within that journey.","outputs":["Customer journey and sales and marketing workflow","CRM requirements and selection or rollout plan","Channel, campaign and sales measurement framework"]}}
);


export const primaryServiceSlugs = ['digital-transformation','client-side-advisory','data-driven-marketing','software-integration','data-bi','operations'];
export const advisoryDetail = {
  "fa": {
    "heading": "مثال: کسب‌وکار شما به وب‌سایت نیاز دارد",
    "example": "به جای اینکه بدون شناخت نیاز با اولین تیم طراحی سایت قرارداد ببندید، می‌توانیم هدف سایت، امکانات ضروری، بودجه و معیار تحویل را روشن کنیم. سپس تیم‌های مناسب را بررسی کنیم، در مذاکره و تعیین محدوده همکاری همراه شما باشم و پس از انتخاب تیم، بر پیشرفت و تحویل فنی نظارت کنم. قرارداد و اجرای سایت می‌تواند مستقیماً با همان تیم باشد.",
    "experience": "پشتوانه این خدمت حدود ۱۲ تا ۱۳ سال تجربه همکاری با پیمانکاران و تأمین‌کنندگان در توزین صدر، در زمینه خرید و تأمین، طراحی، فناوری، بازاریابی و جذب متخصص است.",
    "independence": "معیار ارزیابی منافع کارفرماست. هر ارتباط یا منفعت مالی احتمالی با پیمانکار باید شفاف باشد. بررسی حقوقی تخصصی قرارداد در صورت نیاز با متخصص حقوقی انجام می‌شود.",
    "applications": "این همراهی برای انتخاب CRM و نرم‌افزار مالی، توسعه نرم‌افزار، آژانس بازاریابی، اتوماسیون، داشبورد، خرید تخصصی و ارزیابی نیروهای متخصص نیز در محدوده تجربه قابل بررسی است."
  },
  "en": {
    "heading": "Example: your business needs a website",
    "example": "Rather than signing with the first website team before clarifying the need, we can define the website's purpose, essential features, budget and acceptance criteria. I can help assess suitable teams, support negotiation and scope definition, and oversee progress and technical handover once a team is selected. The website contract and implementation can be directly with that team.",
    "experience": "This service draws on roughly 12 to 13 years of working with contractors and suppliers at Tozin Sadr, across procurement, design, technology, marketing and specialist recruitment.",
    "independence": "Evaluation is guided by the client's interests. Any relationship or financial interest involving a supplier should be disclosed. Specialist legal review of contracts is handled by a legal professional where needed.",
    "applications": "Similar support can be considered, within my experience, for CRM and accounting software selection, software development, marketing agencies, automation, dashboards, specialist purchasing and technical recruitment assessments."
  }
};
export const engagementModes = {
  "fa": [
    [
      "مشاوره موردی",
      "بررسی یک تصمیم، پیشنهاد پیمانکار یا مسئله مشخص."
    ],
    [
      "طراحی و راهبری پروژه",
      "عارضه‌یابی، طراحی فرایند یا راهکار، انتخاب تیم و نظارت در محدوده توافق."
    ],
    [
      "همراهی مستمر مدیر",
      "همراهی دوره‌ای برای تصمیم‌ها و اولویت‌های اجرایی، متناسب با نیاز و توافق."
    ]
  ],
  "en": [
    [
      "Focused consultation",
      "Review one specific decision, supplier proposal or challenge."
    ],
    [
      "Project design & oversight",
      "Diagnosis, process or solution design, team selection and oversight within an agreed scope."
    ],
    [
      "Ongoing advisory",
      "Periodic support for management decisions and delivery priorities, tailored to agreed needs."
    ]
  ]
};

export const articleInfo = [
  {slug:'kpi-before-dashboard', category:{fa:'داده و تصمیم',en:'DATA & DECISIONS'}, fa:{title:'پیش از ساخت داشبورد، تصمیم را مشخص کنید',summary:'چهار پرسش برای اینکه گزارش مدیریتی به یک ابزار تصمیم‌گیری تبدیل شود.'},en:{title:'Define the decision before building the dashboard',summary:'Four questions that connect management reporting to a useful decision.'}},
  {slug:'automation-start-small',category:{fa:'فرایند و فناوری',en:'PROCESS & TECHNOLOGY'},fa:{title:'اتوماسیون را از یک فرایند روشن شروع کنید',summary:'چگونه یک فرصت کوچک، قابل ارزیابی و مناسب برای خودکارسازی انتخاب کنیم؟'},en:{title:'Start automation with one clear process',summary:'How to choose a small, measurable opportunity for business automation.'}},
];
