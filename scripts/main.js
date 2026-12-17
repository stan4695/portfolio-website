/* ==========================================================================
   Catalin Stan — Portfolio Interactive Logic
   Bilingual EN/RO, Procedural Low-Resource Live Gradient, Smooth Accordions,
   Spotlight Micro-Interactions, Project Modal & Server-Protected Contact Form
   ========================================================================== */

'use strict';

/* ---------- Translation Dictionary (EN / RO) ---------- */
const TRANSLATIONS = {
  en: {
    'page.title': 'Catalin Stan • Portfolio',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'nav.cta': "Let's Talk",
    'mobile.about': 'About Me',
    'mobile.skills': 'Tech Stack & Skills',
    'mobile.projects': 'Featured Projects',
    'mobile.experience': 'Experience & Education',
    'mobile.contact': 'Contact Me',
    'hero.status': 'Bucharest, Romania • Open to collaborations & opportunities',
    'hero.greeting': "Hi, I'm",
    'hero.description':
      'Electronics & Telecommunications engineer from **ETTI Bucharest** building practical software across **Android (Kotlin)**, **AI Computer Vision**, **Embedded & IoT**, **Networking**, and **Cybersecurity**.',
    'hero.ctaProjects': 'Explore Projects',
    'hero.ctaContact': 'Get in Touch',
    'hero.findMe': 'Find me on',
    'metrics.projects': 'Engineering Projects',
    'metrics.etti': 'Electronics & Telecom',
    'metrics.ccna': 'Modules Completed',
    'metrics.focusVal': 'Security-First',
    'metrics.focusLabel': 'Mobile • IoT • Cybersec',
    'about.eyebrow': 'About Me',
    'about.title': 'Bridging hardware, security, and intuitive software',
    'about.subtitle':
      'From microcontroller sensors, networking, and cybersecurity to native Android apps powered by deep learning.',
    'about.p1':
      "I'm **Stan Cătălin-Ionel**, an engineer trained at the **Faculty of Electronics, Telecommunications, and Information Technology (ETTI)** in Bucharest, with a strong passion for **software development**, **mobile apps**, **embedded systems**, **networking**, and **cybersecurity**.",
    'about.p2':
      'Fascinated by technology from a young age, I enjoy turning real-world problems into complete, secure, and reliable systems — from training a real-time **YOLOv10** computer vision model for visually impaired pedestrians and crafting a native **Jetpack Compose** parking assistant, to hardening **web & network architectures** and building autonomous **ESP32** hardware.',
    'about.p3':
      'Outside of engineering, code, and **Capture The Flag (CTF)** security challenges, I enjoy **photography** — bringing the same eye for composition, precision, and detail into every project I build.',
    'about.tagMobile': 'Mobile Engineering',
    'about.tagCyber': 'Cybersecurity & CTF',
    'about.tagAI': 'Computer Vision & AI',
    'about.tagEmbedded': 'Embedded & IoT',
    'about.tagNet': 'Networking',
    'about.tagPhoto': 'Photography',
    'about.pillar1Title': 'Native Android & AI Systems',
    'about.pillar1Desc':
      'Building offline-first **Kotlin & Jetpack Compose** apps integrating on-device **TFLite** vision models, hardware sensors, **CameraX**, and **Room** databases.',
    'about.pillar2Title': 'Networking & Cybersecurity',
    'about.pillar2Desc':
      'Completed all three **CCNA modules (CCNA 1–3)** with hands-on **CTF** problem-solving, secure authentication design, and defense-in-depth web hardening.',
    'about.pillar3Title': 'Embedded Hardware, IoT & Web',
    'about.pillar3Desc':
      'Designing real-time **C++** firmware for **ESP32** and **Intel Galileo** robots alongside structured **Java/JSP**, **JavaFX**, and **MySQL** web & desktop systems.',
    'skills.eyebrow': 'Capabilities',
    'skills.title': 'Tech Stack & Core Skills',
    'skills.subtitle':
      'Technologies, security practices, and engineering tools I use to design and ship reliable software and hardware projects.',
    'skills.catLanguages': 'Programming Languages',
    'skills.catMobile': 'Mobile & AI / Vision',
    'skills.catWeb': 'Web & Databases',
    'skills.catSecNet': 'Cybersecurity, Networking & Embedded',
    'skills.catSoft': 'Engineering Mindset & Soft Skills',
    'skills.soft1': 'Problem Solving',
    'skills.soft2': 'Critical Thinking',
    'skills.soft3': 'Teamwork & Collaboration',
    'skills.soft4': 'Attention to Detail',
    'skills.soft5': 'Self-Discipline',
    'skills.soft6': 'Fast Adaptability',
    'projects.eyebrow': 'Portfolio',
    'projects.title': 'Featured Projects',
    'projects.subtitle':
      "A curated selection of mobile, AI, embedded IoT, and web applications I've designed and built. Click any project for architecture highlights.",
    'projects.filterAll': 'All Projects',
    'projects.filterMobile': 'Mobile & AI',
    'projects.filterEmbedded': 'Embedded & IoT',
    'projects.filterWeb': 'Web & Desktop',
    'projects.badgeFeatured': 'Featured',
    'projects.badgeThesis': "Bachelor's Thesis",
    'projects.btnDetails': 'Details',
    'projects.btnRepo': 'GitHub Repo',
    'projects.quickView': 'Quick Preview',
    'proj.parkmate.title': 'ParkMate — Smart Android Parking Assistant',
    'proj.parkmate.desc':
      'Native Kotlin & Jetpack Compose app that automatically remembers where you parked when car Bluetooth disconnects, pairs spots with annotated CameraX photos and paid parking timers, and guides you back via a live sensor compass.',
    'proj.ainavassist.title': 'AINavAssist — AI Assistive Navigation System',
    'proj.ainavassist.desc':
      'Real-time obstacle detection Android system helping visually impaired individuals navigate safely using a custom-trained YOLOv10n TFLite model, ESP32 Bluetooth distance sensors, and multimodal voice (TTS) + adaptive haptic alerts.',
    'proj.musicStore.title': 'Music Store Admin Web',
    'proj.musicStore.desc':
      'Role-based web administration platform built with JavaServer Pages and MySQL to manage album inventory, client accounts, and orders with hashed authentication and dynamic table sorting.',
    'proj.obstacle.title': 'Obstacle Detection & Avoidance System',
    'proj.obstacle.desc':
      'Autonomous robotic vehicle controlled by an Intel Galileo Gen 2 board and three HC-SR04 ultrasonic sensors that measures surroundings in real time and dynamically steers away from collisions.',
    'proj.esp32.title': 'ESP32 Wi-Fi & Bluetooth Bridge',
    'proj.esp32.desc':
      'Dual-protocol IoT firmware running on an ESP32 microcontroller that fetches structured JSON data from a remote REST API over Wi-Fi and relays it reliably to a companion mobile app via Bluetooth.',
    'proj.crud.title': 'Telecom CRUD Management App',
    'proj.crud.desc':
      'Interactive JavaFX & FXML desktop application for managing Many-to-Many MySQL relationships between telecom subscribers, providers, and active subscriptions with full CRUD operations.',
    'proj.webDb.title': 'Web Database Interface',
    'proj.webDb.desc':
      'Server-side database management web interface powered by JavaServer Pages, reusable JavaBeans data-access classes, Apache Tomcat 10, and MySQL for responsive relational record control.',
    'exp.eyebrow': 'Background',
    'exp.title': 'Experience & Education',
    'exp.subtitle':
      'Academic foundations, technical competitions, networking courses, and community contributions that shaped my engineering journey.',
    'exp.colActivities': 'Activities & Competitions',
    'exp.colEdu': 'Education & Courses',
    'loc.bucharest': 'Bucharest, RO',
    'exp.hackDate': 'March 2024',
    'exp.hackRole': 'Hackathon Contestant — CTF Track',
    'exp.hack1':
      'Solved complex technical puzzles and practical cybersecurity challenges in the Capture The Flag (CTF) competition.',
    'exp.hack2':
      'Participated in expert-led workshops by Lucian Gruia and Horia Cucu covering engineering effectiveness and AI-based speech recognition.',
    'exp.hack3': 'Demonstrated rapid problem-solving and teamwork under tight competitive deadlines.',
    'exp.sessDate': 'May 2023',
    'exp.sessRole': 'Contestant & Product Presenter',
    'exp.sessOrg': 'Student Scientific Communications Session • UPB ETTI',
    'exp.sess1': 'Collaborated in a four-member team to conceptualize and architect a smart trip-planning application.',
    'exp.sess2': 'Led UI/UX mockup design and product storytelling to communicate user value clearly.',
    'exp.sess3': 'Presented the architecture, features, and technical roadmap before a faculty judging panel.',
    'exp.roboDate': 'November 2022',
    'exp.roboRole': 'Robochallenge Volunteer — Social Media Responsible',
    'exp.roboOrg': 'League of Electronics Students (LSE)',
    'exp.robo1':
      'Produced engaging posts, stories, and reels spotlighting international robotics teams, robots, and arena battles.',
    'exp.robo2': 'Coordinated with the media team to execute a live multi-day event communication strategy.',
    'exp.robo3': 'Strengthened skills in visual storytelling, community management, and audience analytics.',
    'edu.ettiRole': 'B.Sc. in Technologies & Telecommunication Systems (TST)',
    'edu.ettiOrg': 'Faculty of Electronics, Telecommunications & IT (ETTI • UPB)',
    'edu.etti1':
      "**Bachelor's Thesis:** **AINavAssist** — real-time **YOLOv10n & ESP32** assistive navigation system for visually impaired users.",
    'edu.etti2': 'Focused on **network architectures**, **microprocessors**, **embedded systems**, and **software engineering**.',
    'edu.viewCourses': 'View Relevant Coursework & Grades',
    'edu.c1': 'Microprocessor Architecture',
    'edu.c2': 'Basics of Operating Systems & Virtualization',
    'edu.c3': 'Project 1 — Electronic Devices & Circuits',
    'edu.c4': 'Project 2 — Programmable Electronics',
    'edu.c5': 'Network Architectures and Internet',
    'edu.c6': 'Digital Integrated Circuits',
    'edu.c7': 'Microcontrollers',
    'edu.ccnaDate': 'Nov 2023 — 2024',
    'edu.ccnaRole': 'CCNA 1, CCNA 2 & CCNA 3 — Certificates of Completion',
    'edu.ccnaSummary':
      'Completed all three **Cisco Networking Academy** CCNA modules (**Certificates of Completion**), covering routing, switching, wireless, **network security**, and automation.',
    'edu.viewCcna': 'View Completed CCNA Modules (1, 2 & 3)',
    'edu.ccna1': 'Introduction to Networks (IPv4/IPv6, Subnetting, Ethernet, Cisco IOS)',
    'edu.ccna2': 'Switching, Routing, and Wireless Essentials (VLANs, STP, WLAN Security)',
    'edu.ccna3': 'Enterprise Networking, Security, and Automation (OSPF, ACLs, VPN, QoS)',
    'edu.completedBadge': 'Completed',
    'edu.hsRole': 'Mathematics & Computer Science',
    'edu.hsOrg': 'Constantin Cantacuzino National College',
    'edu.hs1': 'Built a strong foundation in algorithms, data structures, C++, and analytical mathematics.',
    'contact.eyebrow': 'Contact Me',
    'contact.titleStart': "Let's build something",
    'contact.titleAccent': 'great together',
    'contact.subtitle':
      "Have an idea, an engineering role, or a project collaboration in mind? Drop a message below and I'll reply promptly.",
    'contact.lead':
      "Whether you're looking for a developer passionate about **Android**, **AI**, **embedded systems**, **networking**, or **cybersecurity** — or simply want to connect and talk tech or photography — my inbox is always open.",
    'contact.emailLabel': 'Direct Email',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',
    'contact.locLabel': 'Location',
    'contact.locVal': 'Bucharest, Romania (EET / UTC+2)',
    'contact.respLabel': 'Typical Response',
    'contact.respVal': 'Usually within 24 hours',
    'contact.formTitle': 'Send a Message',
    'contact.formSubtitle': 'Choose a quick topic or write your own subject below.',
    'contact.topic1': 'Job Opportunity',
    'contact.topic2': 'Project Collaboration',
    'contact.topic3': 'Technical Inquiry',
    'contact.topic4': 'Just Saying Hi',
    'contact.fieldName': 'Full Name',
    'contact.fieldEmail': 'Email Address',
    'contact.fieldSubject': 'Subject',
    'contact.fieldMessage': 'Message',
    'contact.phName': 'Alex Popescu',
    'contact.phEmail': 'alex@example.com',
    'contact.phSubject': 'e.g. Android / Cybersecurity Collaboration',
    'contact.phMessage': 'Tell me about your project, role, or question...',
    'contact.errName': 'Please enter your name (at least 2 characters).',
    'contact.errEmail': 'Please enter a valid email address.',
    'contact.errSubject': 'Please add a short subject (at least 3 characters).',
    'contact.errMessage': 'Please write a message of at least 10 characters.',
    'contact.submit': 'Send Message',
    'contact.sending': 'Sending Message...',
    'contact.privacy':
      'Protected by server-side anti-spam rate limiting (1 message / 30 min). Your email is never shared.',
    'contact.successTitle': 'Message Sent Successfully!',
    'contact.successDefault':
      "Thank you for reaching out! Your message has been delivered to Catalin and you'll receive a response soon.",
    'contact.sendAnother': 'Send Another Message',
    'footer.tagline': 'Crafted with precision in Bucharest.',
    'modal.highlightsTitle': 'Key Architecture & Features',
    'modal.viewGithub': 'View Source on GitHub',
    'modal.watchDemo': 'Watch Video Demo',
    'toast.emailCopied': 'Email copied: scatalin800@gmail.com',
    'toast.sent': 'Message delivered successfully!',
    'toast.draftCopied': 'Message draft copied to clipboard!',
    'toast.draftManual': 'Please select and copy your message manually.',
    'toast.langSwitched': 'Language switched to English'
  },
  ro: {
    'page.title': 'Catalin Stan • Portofoliu',
    'nav.about': 'Despre',
    'nav.skills': 'Competențe',
    'nav.projects': 'Proiecte',
    'nav.experience': 'Experiență',
    'nav.contact': 'Contact',
    'nav.cta': 'Scrie-mi',
    'mobile.about': 'Despre mine',
    'mobile.skills': 'Tehnologii & Competențe',
    'mobile.projects': 'Proiecte',
    'mobile.experience': 'Experiență & Educație',
    'mobile.contact': 'Contact',
    'hero.status': 'București, România • Deschis la colaborări și oportunități',
    'hero.greeting': 'Salut, sunt',
    'hero.description':
      'Inginer format la **ETTI București**, pasionat de **Android (Kotlin)**, **AI & Computer Vision**, **sisteme Embedded & IoT**, **Rețelistică** și **Cybersecurity**.',
    'hero.ctaProjects': 'Vezi proiectele',
    'hero.ctaContact': 'Contactează-mă',
    'hero.findMe': 'Mă găsești pe',
    'metrics.projects': 'Proiecte realizate',
    'metrics.etti': 'Electronică & Telecom',
    'metrics.ccna': 'Module finalizate',
    'metrics.focusVal': 'Securitate & Cod',
    'metrics.focusLabel': 'Mobile • IoT • Cybersec',
    'about.eyebrow': 'Despre mine',
    'about.title': 'De la hardware și rețelistică la aplicații sigure și utile',
    'about.subtitle':
      'Îmbin pasiunea pentru microcontrolere, rețele și cybersecurity cu dezvoltarea de aplicații Android și soluții AI.',
    'about.p1':
      'Sunt **Stan Cătălin-Ionel**, absolvent al **Facultății de Electronică, Telecomunicații și Tehnologia Informației (ETTI)** din București, cu o pasiune puternică pentru **programare**, **aplicații mobile**, **sisteme embedded**, **rețelistică** și **cybersecurity**.',
    'about.p2':
      'Fascinat de tehnologie încă din copilărie, îmi place să transform probleme concrete în sisteme complete și bine gândite — fie că antrenez un model **YOLOv10** în timp real pentru asistarea persoanelor cu deficiențe de vedere, construiesc o aplicație nativă **Jetpack Compose** cu automatizare Bluetooth, lucrez la **securitatea aplicațiilor și a rețelelor** sau dezvolt proiecte hardware cu **ESP32**.',
    'about.p3':
      'În afara proiectelor tehnice și a provocărilor de tip **Capture The Flag (CTF)**, **fotografia** este hobby-ul meu preferat — o pasiune care mă ajută să aduc același simț al detaliului și al compoziției în fiecare interfață pe care o creez.',
    'about.tagMobile': 'Aplicații Mobile',
    'about.tagCyber': 'Cybersecurity & CTF',
    'about.tagAI': 'Computer Vision & AI',
    'about.tagEmbedded': 'Embedded & IoT',
    'about.tagNet': 'Rețelistică',
    'about.tagPhoto': 'Fotografie',
    'about.pillar1Title': 'Android Nativ & AI',
    'about.pillar1Desc':
      'Dezvolt aplicații **Kotlin & Jetpack Compose** offline-first, integrând modele **TFLite** direct pe dispozitiv, senzori hardware, **CameraX** și baze de date **Room**.',
    'about.pillar2Title': 'Rețelistică & Cybersecurity',
    'about.pillar2Desc':
      'Am parcurs toate cele 3 module **CCNA (CCNA 1–3)** și îmbin experiența practică din competiții **CTF** cu bune practici de autentificare și securizare web.',
    'about.pillar3Title': 'Embedded, IoT & Web',
    'about.pillar3Desc':
      'Scriu firmware **C++** pentru **ESP32** și platforme robotice **Intel Galileo**, alături de aplicații web și desktop în **Java/JSP**, **JavaFX** și **MySQL**.',
    'skills.eyebrow': 'Tehnologii',
    'skills.title': 'Tehnologii & Competențe',
    'skills.subtitle':
      'Limbajele, framework-urile și instrumentele cu care lucrez în proiectele mele software, de rețelistică și hardware.',
    'skills.catLanguages': 'Limbaje de programare',
    'skills.catMobile': 'Mobile & AI / Vision',
    'skills.catWeb': 'Web & Baze de date',
    'skills.catSecNet': 'Cybersecurity, Rețelistică & Embedded',
    'skills.catSoft': 'Abilități personale (Soft Skills)',
    'skills.soft1': 'Rezolvarea problemelor',
    'skills.soft2': 'Gândire analitică',
    'skills.soft3': 'Lucru în echipă',
    'skills.soft4': 'Atenție la detalii',
    'skills.soft5': 'Disciplină și organizare',
    'skills.soft6': 'Adaptabilitate',
    'projects.eyebrow': 'Portofoliu',
    'projects.title': 'Proiecte',
    'projects.subtitle':
      'O selecție de proiecte mobile, AI, embedded IoT și web la care am lucrat. Apasă pe „Detalii” pentru o privire rapidă asupra arhitecturii.',
    'projects.filterAll': 'Toate',
    'projects.filterMobile': 'Mobile & AI',
    'projects.filterEmbedded': 'Embedded & IoT',
    'projects.filterWeb': 'Web & Desktop',
    'projects.badgeFeatured': 'Recomandat',
    'projects.badgeThesis': 'Licență',
    'projects.btnDetails': 'Detalii',
    'projects.btnRepo': 'Cod GitHub',
    'projects.quickView': 'Vezi detalii',
    'proj.parkmate.title': 'ParkMate — Aplicație Android pentru locul de parcare',
    'proj.parkmate.desc':
      'Aplicație nativă Kotlin & Jetpack Compose care salvează automat locul de parcare la deconectarea Bluetooth-ului din mașină, permite poze adnotate cu CameraX, timer de parcare cu plată și ghidare înapoi cu busola.',
    'proj.ainavassist.title': 'AINavAssist — Sistem AI de detecție a obstacolelor',
    'proj.ainavassist.desc':
      'Aplicație Android creată pentru persoanele cu deficiențe de vedere: detectează obstacole în timp real cu un model YOLOv10n (TFLite), primește distanța prin Bluetooth de la un ESP32 și oferă alerte vocale + vibrații.',
    'proj.musicStore.title': 'Music Store Admin Web',
    'proj.musicStore.desc':
      'Panou web de administrare în JavaServer Pages și MySQL pentru gestiunea albumelor, clienților și comenzilor, cu autentificare sigură (parole hash-uite), roluri de acces și sortare pe coloane.',
    'proj.obstacle.title': 'Sistem autonom de evitare a obstacolelor',
    'proj.obstacle.desc':
      'Robot autonom bazat pe Intel Galileo Gen 2 și trei senzori ultrasonici HC-SR04, care detectează obstacolele din jur și își ajustează direcția în timp real pentru a evita coliziunile.',
    'proj.esp32.title': 'ESP32 Wi-Fi & Bluetooth Bridge',
    'proj.esp32.desc':
      'Proiect IoT pe ESP32 care preia date JSON dintr-un REST API prin Wi-Fi și le transmite în timp real către o aplicație mobilă prin Bluetooth.',
    'proj.crud.title': 'Aplicație Desktop CRUD (JavaFX)',
    'proj.crud.desc':
      'Aplicație desktop în JavaFX, FXML și MySQL pentru gestionarea unei relații Many-to-Many între abonați, operatori telecom și abonamente, cu toate operațiile CRUD.',
    'proj.webDb.title': 'Interfață Web pentru Baze de Date',
    'proj.webDb.desc':
      'Interfață web construită cu JSP, JavaBeans, Apache Tomcat 10 și MySQL pentru vizualizarea și administrarea rapidă a datelor relaționale.',
    'exp.eyebrow': 'Experiență',
    'exp.title': 'Experiență & Educație',
    'exp.subtitle':
      'Studiile, concursurile tehnice, cursurile de rețelistică și activitățile de voluntariat care mi-au conturat parcursul.',
    'exp.colActivities': 'Activități & Competiții',
    'exp.colEdu': 'Educație & Cursuri',
    'loc.bucharest': 'București, RO',
    'exp.hackDate': 'Martie 2024',
    'exp.hackRole': 'Participant Hackathon — Secțiunea CTF',
    'exp.hack1':
      'Rezolvarea de provocări tehnice și exerciții practice de securitate cibernetică în cadrul competiției Capture The Flag (CTF).',
    'exp.hack2':
      'Participare la workshop-uri susținute de Lucian Gruia și Horia Cucu despre eficiență și recunoaștere vocală cu AI.',
    'exp.hack3': 'Rezolvarea rapidă a problemelor și colaborare eficientă în echipă sub presiunea timpului.',
    'exp.sessDate': 'Mai 2023',
    'exp.sessRole': 'Participant — Sesiunea de Comunicări Științifice',
    'exp.sessOrg': 'Sesiunea de Comunicări Științifice Studențești • UPB ETTI',
    'exp.sess1': 'Colaborare într-o echipă de 4 studenți pentru conceperea unei aplicații inteligente de planificare a călătoriilor.',
    'exp.sess2': 'Realizarea mockup-ului UI/UX și a prezentării vizuale a funcționalităților aplicației.',
    'exp.sess3': 'Susținerea conceptului și a arhitecturii în fața comisiei de evaluare.',
    'exp.roboDate': 'Noiembrie 2022',
    'exp.roboRole': 'Voluntar Robochallenge — Responsabil Social Media',
    'exp.roboOrg': 'Liga Studenților Electroniști (LSE)',
    'exp.robo1':
      'Crearea de postări, story-uri și reels cu echipele participante, roboții și momentele cheie din competiție.',
    'exp.robo2': 'Implementarea strategiei de comunicare pe durata evenimentului alături de echipa media.',
    'exp.robo3': 'Experiență practică în creare de conținut, comunicare și gestionarea comunității online.',
    'edu.ettiRole': 'Licență — Tehnologii și Sisteme de Telecomunicații (TST)',
    'edu.ettiOrg': 'Facultatea de Electronică, Telecomunicații și TI (ETTI • UPB)',
    'edu.etti1':
      '**Lucrare de licență:** **AINavAssist** — sistem asistiv în timp real (**YOLOv10n & ESP32**) pentru persoane cu deficiențe de vedere.',
    'edu.etti2': 'Accent pe **arhitecturi de rețea**, **microprocesoare**, **sisteme embedded** și **programare**.',
    'edu.viewCourses': 'Vezi materiile relevante și notele',
    'edu.c1': 'Arhitectura microprocesoarelor',
    'edu.c2': 'Bazele sistemelor de operare și virtualizare',
    'edu.c3': 'Proiect 1 — Dispozitive și circuite electronice',
    'edu.c4': 'Proiect 2 — Electronică programabilă',
    'edu.c5': 'Arhitecturi de rețea și Internet',
    'edu.c6': 'Circuite integrate digitale',
    'edu.c7': 'Microcontrolere',
    'edu.ccnaDate': 'Nov 2023 — 2024',
    'edu.ccnaRole': 'CCNA 1, CCNA 2 & CCNA 3 — Certificate of Completion',
    'edu.ccnaSummary':
      'Am finalizat toate cele 3 module **Cisco Networking Academy** (**Certificate of Completion**), acoperind routing, switching, wireless, **securitate de rețea** și automatizare.',
    'edu.viewCcna': 'Vezi cele 3 module CCNA finalizate',
    'edu.ccna1': 'Introduction to Networks (IPv4/IPv6, Subnetting, Ethernet, Cisco IOS)',
    'edu.ccna2': 'Switching, Routing, and Wireless Essentials (VLAN, STP, Securitate WLAN)',
    'edu.ccna3': 'Enterprise Networking, Security, and Automation (OSPF, ACL, VPN, QoS)',
    'edu.completedBadge': 'Finalizat',
    'edu.hsRole': 'Matematică-Informatică',
    'edu.hsOrg': 'Colegiul Național „Constantin Cantacuzino”',
    'edu.hs1': 'Bază solidă în algoritmică, structuri de date, C++ și matematică.',
    'contact.eyebrow': 'Contact',
    'contact.titleStart': 'Hai să',
    'contact.titleAccent': 'colaborăm',
    'contact.subtitle':
      'Ai o idee de proiect, o oportunitate sau vrei pur și simplu să schimbăm câteva idei? Lasă-mi un mesaj mai jos.',
    'contact.lead':
      'Fie că ești în căutarea cuiva pasionat de **Android**, **AI**, **sisteme embedded**, **rețelistică** sau **cybersecurity** — sau vrei doar să vorbim despre tehnologie ori fotografie — îmi poți scrie oricând.',
    'contact.emailLabel': 'Email direct',
    'contact.copy': 'Copiază',
    'contact.copied': 'Copiat',
    'contact.locLabel': 'Locație',
    'contact.locVal': 'București, România (EET / UTC+2)',
    'contact.respLabel': 'Timp de răspuns',
    'contact.respVal': 'De obicei în sub 24 de ore',
    'contact.formTitle': 'Trimite un mesaj',
    'contact.formSubtitle': 'Alege rapid un subiect sau completează-l pe al tău mai jos.',
    'contact.topic1': 'Oportunitate de job',
    'contact.topic2': 'Colaborare proiect',
    'contact.topic3': 'Întrebare tehnică',
    'contact.topic4': 'Alt subiect',
    'contact.fieldName': 'Nume complet',
    'contact.fieldEmail': 'Adresă de email',
    'contact.fieldSubject': 'Subiect',
    'contact.fieldMessage': 'Mesaj',
    'contact.phName': 'Alex Popescu',
    'contact.phEmail': 'alex@exemplu.ro',
    'contact.phSubject': 'ex. Colaborare Android / Cybersecurity',
    'contact.phMessage': 'Scrie-mi câteva detalii despre proiect, colaborare sau întrebarea ta...',
    'contact.errName': 'Te rog introdu numele tău (minim 2 caractere).',
    'contact.errEmail': 'Te rog introdu o adresă de email validă.',
    'contact.errSubject': 'Te rog completează un subiect (minim 3 caractere).',
    'contact.errMessage': 'Te rog scrie un mesaj de minim 10 caractere.',
    'contact.submit': 'Trimite mesajul',
    'contact.sending': 'Se trimite...',
    'contact.privacy':
      'Protejat prin limitare pe server (1 mesaj / 30 min). Adresa ta de email nu este partajată.',
    'contact.successTitle': 'Mesajul a fost trimis!',
    'contact.successDefault':
      'Mulțumesc pentru mesaj! A ajuns la mine și îți voi răspunde cât mai curând.',
    'contact.sendAnother': 'Trimite alt mesaj',
    'footer.tagline': 'București, România.',
    'modal.highlightsTitle': 'Arhitectură & Funcționalități',
    'modal.viewGithub': 'Vezi codul pe GitHub',
    'modal.watchDemo': 'Vezi demo video',
    'toast.emailCopied': 'Email copiat: scatalin800@gmail.com',
    'toast.sent': 'Mesaj trimis cu succes!',
    'toast.draftCopied': 'Mesajul a fost copiat în clipboard!',
    'toast.draftManual': 'Te rog selectează și copiază mesajul manual.',
    'toast.langSwitched': 'Limba a fost schimbată în Română'
  }
};

const ROLE_LISTS = {
  en: [
    'Android & Kotlin Developer',
    'Cybersecurity & Networking',
    'AI & Computer Vision',
    'Embedded Systems & IoT'
  ],
  ro: [
    'Dezvoltator Android & Kotlin',
    'Rețelistică & Cybersecurity',
    'AI & Computer Vision',
    'Sisteme Embedded & IoT'
  ]
};

let currentLang = document.documentElement.getAttribute('lang') === 'ro' ? 'ro' : 'en';
let refreshRoleRotator = null;
let refreshProjectsCount = null;
let refreshNavPill = null;

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
}

document.addEventListener('DOMContentLoaded', () => {
  // Always start cleanly at the top on fresh loads without a URL anchor hash
  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
  initLiveGradientBackground();
  initTheme();
  initLanguage();
  initNavigation();
  initScrollEffects();
  initRoleRotator();
  initHero3DTilt();
  initMagneticElements();
  initMetricCountUp();
  initScrollReveal();
  initAccordions();
  initSpotlightCards();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initCurrentYear();
});

/* ---------- 0. Dynamic Procedural Live Gradient Canvas (Ultra-Low Resource) ---------- */
function initLiveGradientBackground() {
  const canvas = document.getElementById('liveGradientCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  // Low internal resolution (160x90) scaled smoothly by GPU blur -> < 0.2ms per frame!
  const W = 160;
  const H = 90;
  canvas.width = W;
  canvas.height = H;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DARK_PALETTE = {
    base: '#070b14',
    orbs: [
      { color: 'rgba(56, 189, 248, 0.34)', r: 58, ax: 0.25, ay: 0.3, sx: 0.23, sy: 0.17, px: 0.0, py: 0.4 },
      { color: 'rgba(99, 102, 241, 0.36)', r: 64, ax: 0.72, ay: 0.65, sx: 0.19, sy: 0.25, px: 1.7, py: 0.9 },
      { color: 'rgba(168, 85, 247, 0.22)', r: 52, ax: 0.55, ay: 0.24, sx: 0.15, sy: 0.21, px: 3.1, py: 2.2 },
      { color: 'rgba(16, 185, 129, 0.18)', r: 48, ax: 0.3, ay: 0.78, sx: 0.21, sy: 0.14, px: 4.4, py: 1.3 }
    ]
  };

  const LIGHT_PALETTE = {
    base: '#f8fafc',
    orbs: [
      { color: 'rgba(56, 189, 248, 0.28)', r: 62, ax: 0.25, ay: 0.3, sx: 0.23, sy: 0.17, px: 0.0, py: 0.4 },
      { color: 'rgba(129, 140, 248, 0.26)', r: 66, ax: 0.74, ay: 0.66, sx: 0.19, sy: 0.25, px: 1.7, py: 0.9 },
      { color: 'rgba(192, 132, 252, 0.20)', r: 54, ax: 0.54, ay: 0.24, sx: 0.15, sy: 0.21, px: 3.1, py: 2.2 },
      { color: 'rgba(52, 211, 153, 0.18)', r: 50, ax: 0.3, ay: 0.78, sx: 0.21, sy: 0.14, px: 4.4, py: 1.3 }
    ]
  };

  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let mouseX = 0.5;
  let mouseY = 0.5;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      targetMouseX = e.clientX / (window.innerWidth || 1);
      targetMouseY = e.clientY / (window.innerHeight || 1);
    },
    { passive: true }
  );

  const renderFrame = (timeSec) => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const palette = isLight ? LIGHT_PALETTE : DARK_PALETTE;

    mouseX += (targetMouseX - mouseX) * 0.04;
    mouseY += (targetMouseY - mouseY) * 0.04;

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = palette.base;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = isLight ? 'source-over' : 'screen';

    const offsetX = (mouseX - 0.5) * 14;
    const offsetY = (mouseY - 0.5) * 10;

    for (let i = 0; i < palette.orbs.length; i++) {
      const o = palette.orbs[i];
      const cx = (o.ax + Math.sin(timeSec * o.sx + o.px) * 0.2) * W + offsetX * (i % 2 === 0 ? 1 : -0.7);
      const cy = (o.ay + Math.cos(timeSec * o.sy + o.py) * 0.22) * H + offsetY * (i % 2 === 0 ? 0.8 : -1);

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r);
      grad.addColorStop(0, o.color);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }
  };

  if (reducedMotion) {
    renderFrame(1.5);
    return;
  }

  let rafId = null;
  let lastFrame = 0;
  let isScrolling = false;
  let scrollIdleTimer = null;
  const isTouchDevice = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const FRAME_INTERVAL = isTouchDevice ? 50 : 33; // ~20 FPS on mobile touch, ~30 FPS on desktop

  // Pause canvas redraw briefly while actively scrolling on mobile for buttery 60/120fps scroll
  if (isTouchDevice) {
    window.addEventListener(
      'scroll',
      () => {
        isScrolling = true;
        clearTimeout(scrollIdleTimer);
        scrollIdleTimer = setTimeout(() => {
          isScrolling = false;
        }, 140);
      },
      { passive: true }
    );
  }

  const loop = (now) => {
    if (document.hidden) {
      rafId = null;
      return;
    }
    if (!isScrolling && now - lastFrame >= FRAME_INTERVAL) {
      lastFrame = now;
      renderFrame(now * 0.001);
    }
    rafId = window.requestAnimationFrame(loop);
  };

  const startLoop = () => {
    if (!rafId && !document.hidden) {
      rafId = window.requestAnimationFrame(loop);
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      startLoop();
    }
  });

  startLoop();
}

/* ---------- 1. Dark / Light Theme ---------- */
function initTheme() {
  const toggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Storage may be unavailable in strict privacy modes
    }

    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#070b14' : '#f8fafc');
    }
  };

  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
}

/* Safe rich-text renderer supporting **bold** markers with zero innerHTML (100% XSS-safe) */
function setRichText(el, text) {
  if (!text.includes('**')) {
    el.textContent = text;
    return;
  }
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  const nodes = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const strong = document.createElement('strong');
      strong.textContent = part.slice(2, -2);
      nodes.push(strong);
    } else {
      nodes.push(document.createTextNode(part));
    }
  }
  el.replaceChildren(...nodes);
}

/* ---------- 2. Bilingual EN / RO Language Engine ---------- */
function applyLanguage(lang, announce) {
  currentLang = lang === 'ro' ? 'ro' : 'en';
  document.documentElement.setAttribute('lang', currentLang);
  document.title = t('page.title');

  try {
    localStorage.setItem('portfolio-lang', currentLang);
  } catch {
    // ignore storage errors
  }

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const translated = TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key];
    if (translated) {
      setRichText(el, translated);
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const translated = TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key];
    if (translated) {
      el.setAttribute('placeholder', translated);
    }
  });

  if (typeof refreshRoleRotator === 'function') {
    refreshRoleRotator();
  }
  if (typeof refreshProjectsCount === 'function') {
    refreshProjectsCount();
  }
  if (typeof refreshNavPill === 'function') {
    window.requestAnimationFrame(refreshNavPill);
  }
  if (announce) {
    showToast(t('toast.langSwitched'));
  }
}

function initLanguage() {
  let saved = null;
  try {
    saved = localStorage.getItem('portfolio-lang');
  } catch {
    saved = null;
  }

  const initial = saved === 'ro' || saved === 'en' ? saved : 'en';
  applyLanguage(initial, false);

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.langBtn;
      if (target && target !== currentLang) {
        applyLanguage(target, true);
      }
    });
  });
}

/* ---------- 3. Navigation & Mobile Drawer ---------- */
function initNavigation() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const toggleIcon = document.getElementById('mobileMenuIcon');
  const drawer = document.getElementById('mobileDrawer');
  const drawerLinks = document.querySelectorAll('.mobile-drawer__link');

  const setDrawerOpen = (isOpen) => {
    if (!drawer || !toggleBtn || !toggleIcon) return;
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });
  }

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (
      drawer &&
      drawer.classList.contains('is-open') &&
      !drawer.contains(e.target) &&
      toggleBtn &&
      !toggleBtn.contains(e.target)
    ) {
      setDrawerOpen(false);
    }
  });
}

/* ---------- 4. Scroll Progress, Navbar Sliding Pill, Scroll-Spy, Timeline Fill & Back to Top ---------- */
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const navPill = document.getElementById('navPill');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const mobileLinks = document.querySelectorAll('[data-mobile-link]');
  const timelines = document.querySelectorAll('[data-timeline]');

  let ticking = false;
  let currentActiveId = '';

  const positionNavPill = () => {
    if (!navPill) return;
    const activeLink = document.querySelector('.navbar__link.is-active');
    if (activeLink && activeLink.offsetWidth > 0) {
      navPill.style.width = `${activeLink.offsetWidth}px`;
      navPill.style.transform = `translateX(${activeLink.offsetLeft}px)`;
      navPill.classList.add('is-visible');
    } else {
      navPill.classList.remove('is-visible');
    }
  };

  refreshNavPill = positionNavPill;

  const updateTimelines = () => {
    if (!timelines.length) return;
    const focalY = window.innerHeight * 0.72;

    timelines.forEach((tl) => {
      const progressEl = tl.querySelector('.timeline__progress');
      const rect = tl.getBoundingClientRect();
      const raw = (focalY - rect.top) / Math.max(1, rect.height);
      const clamped = Math.min(1, Math.max(0, raw));
      if (progressEl) {
        progressEl.style.transform = `scaleY(${clamped})`;
      }

      tl.querySelectorAll('.timeline-item').forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        item.classList.toggle('is-active-node', itemRect.top + 28 <= focalY);
      });
    });
  };

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress / 100})`;
    }

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 18);
    }

    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 480);
    }

    let activeId = '';
    const offset = 150;
    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        activeId = section.id;
      }
    });

    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = 'contact';
    }

    if (activeId !== currentActiveId) {
      currentActiveId = activeId;
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navLink === activeId);
      });
      mobileLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.mobileLink === activeId);
      });
      positionNavPill();
    }

    updateTimelines();
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    window.requestAnimationFrame(() => {
      positionNavPill();
      updateTimelines();
    });
  }, { passive: true });

  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ---------- 4B. Desktop Hero 3D Perspective Tilt ---------- */
function initHero3DTilt() {
  const visual = document.getElementById('heroVisual');
  const frame = document.getElementById('portraitFrame');
  if (!visual || !frame) return;

  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || reducedMotion) return;

  let raf = null;

  visual.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || raf) return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      raf = window.requestAnimationFrame(() => {
        const rect = frame.getBoundingClientRect();
        const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        const ny = ((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
        const rotY = Math.max(-1, Math.min(1, nx)) * 6.5;
        const rotX = Math.max(-1, Math.min(1, ny)) * -5.5;
        frame.classList.add('is-tilting');
        frame.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        raf = null;
      });
    },
    { passive: true }
  );

  visual.addEventListener('pointerleave', () => {
    frame.classList.remove('is-tilting');
    frame.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

/* ---------- 4C. Subtle Magnetic Pull on Desktop CTAs ---------- */
function initMagneticElements() {
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || reducedMotion) return;

  document.querySelectorAll('.magnetic').forEach((el) => {
    let raf = null;
    const strength = el.classList.contains('btn--icon') ? 4.5 : 5.5;

    el.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || raf) return;
        const cx = e.clientX;
        const cy = e.clientY;
        raf = window.requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect();
          const dx = ((cx - (rect.left + rect.width / 2)) / (rect.width / 2)) * strength;
          const dy = ((cy - (rect.top + rect.height / 2)) / (rect.height / 2)) * strength;
          el.style.transform = `translate3d(${dx.toFixed(2)}px, ${(dy - 2).toFixed(2)}px, 0)`;
          raf = null;
        });
      },
      { passive: true }
    );

    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

/* ---------- 4D. Metric Count-Up Animation ---------- */
function initMetricCountUp() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) return;

  const animateCount = (el) => {
    const target = Number(el.dataset.countTo || 0);
    const suffix = el.dataset.countSuffix || '';
    const duration = 850;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    window.requestAnimationFrame(step);
  };

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => obs.observe(el));
}

/* ---------- 5. Bilingual Typing Role Rotator (pauses when hero is off-screen) ---------- */
function initRoleRotator() {
  const el = document.getElementById('roleRotator');
  if (!el) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timerId = null;
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let heroVisible = true;

  const heroSection = el.closest('.hero');
  if (heroSection && 'IntersectionObserver' in window) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    heroObs.observe(heroSection);
  }

  const getRoles = () => ROLE_LISTS[currentLang] || ROLE_LISTS.en;

  const start = () => {
    clearTimeout(timerId);
    const roles = getRoles();
    roleIdx = 0;
    charIdx = roles[0].length;
    isDeleting = false;
    el.textContent = roles[0];

    if (reducedMotion) return;

    const tick = () => {
      if (!heroVisible || document.hidden) {
        timerId = setTimeout(tick, 400);
        return;
      }

      const activeRoles = getRoles();
      const currentRole = activeRoles[roleIdx % activeRoles.length];
      let delay = 68;

      if (!isDeleting) {
        charIdx++;
        el.textContent = currentRole.slice(0, charIdx);
        if (charIdx >= currentRole.length) {
          isDeleting = true;
          delay = 2200;
        }
      } else {
        charIdx--;
        el.textContent = currentRole.slice(0, charIdx);
        delay = 34;
        if (charIdx <= 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % activeRoles.length;
          delay = 360;
        }
      }

      timerId = setTimeout(tick, delay);
    };

    timerId = setTimeout(() => {
      isDeleting = true;
      tick();
    }, 2300);
  };

  refreshRoleRotator = start;
  start();
}

/* ---------- 6. Scroll Reveal Animations ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------- 7. Smooth Animated Accordions ---------- */
function initAccordions() {
  const accordions = document.querySelectorAll('[data-accordion]');
  accordions.forEach((acc) => {
    const trigger = acc.querySelector('.accordion__trigger');
    const panel = acc.querySelector('.accordion__panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const willOpen = !acc.classList.contains('is-open');
      acc.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      panel.setAttribute('aria-hidden', String(!willOpen));
    });
  });
}

/* ---------- 8. Interactive Cursor Spotlight on Cards ---------- */
function initSpotlightCards() {
  if (
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
  ) {
    return;
  }

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    let raf = null;
    card.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || raf) return;
        const clientX = e.clientX;
        const clientY = e.clientY;
        raf = window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${clientX - rect.left}px`);
          card.style.setProperty('--my', `${clientY - rect.top}px`);
          raf = null;
        });
      },
      { passive: true }
    );
  });
}

/* ---------- 9. Project Category Filters with Pop-In Animation ---------- */
function initProjectFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-card');
  const grid = document.getElementById('projectsGrid');
  const countEl = document.getElementById('projectsCount');
  const total = cards.length;
  let visibleCount = total;

  const updateCountText = () => {
    if (!countEl) return;
    countEl.textContent =
      currentLang === 'ro'
        ? `Se afișează ${visibleCount} din ${total} proiecte`
        : `Showing ${visibleCount} of ${total} projects`;
  };

  refreshProjectsCount = updateCountText;
  updateCountText();

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      tabs.forEach((tBtn) => {
        const active = tBtn === tab;
        tBtn.classList.toggle('is-active', active);
        tBtn.setAttribute('aria-selected', String(active));
      });

      if (grid) {
        grid.classList.toggle('is-filtered', filter !== 'all');
      }

      let visible = 0;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        card.classList.remove('is-filtering-in');
        if (match) {
          card.classList.add('is-visible');
          // Trigger reflow cleanly so animation replays on filter change
          void card.offsetWidth;
          card.classList.add('is-filtering-in');
          visible++;
        }
      });

      visibleCount = visible;
      updateCountText();
    });
  });
}

/* ---------- 10. Bilingual Project Details Modal ---------- */
const PROJECT_DETAILS = {
  parkmate: {
    image: 'images/projects/parkmate.webp',
    repoUrl: 'https://github.com/stan4695/ParkMate',
    tech: ['Kotlin 2.0', 'Jetpack Compose', 'Material 3', 'Dagger Hilt', 'Room SQLite', 'DataStore', 'CameraX', 'osmdroid'],
    en: {
      category: 'Native Android Application • 2026',
      title: 'ParkMate — Smart Android Parking Assistant',
      description:
        'A privacy-first native Android application built with Kotlin, Jetpack Compose, and Material 3 that removes the stress of finding your parked vehicle in dense cities or multi-level garages.',
      highlights: [
        'Automatic spot capture via BluetoothDisconnectReceiver when turning off your car ignition.',
        'Interactive OpenStreetMap view (osmdroid) with live walking route overlay and reverse-geocoded street addresses — no proprietary API keys required.',
        'Built-in CameraX capture & interactive Photo Review canvas supporting Arrow, Circle, and Text annotations for garage pillars and floors.',
        'Paid parking countdown timer with circular Material 3 indicator and exact AlarmManager 10-minute pre-expiry notifications.',
        'Live walking compass ("Guide to Car") using Haversine bearing math and Rotation Vector sensor fusion, plus full English & Romanian localization.'
      ]
    },
    ro: {
      category: 'Aplicație Android Nativă • 2026',
      title: 'ParkMate — Aplicație Android pentru locul de parcare',
      description:
        'Aplicație Android nativă orientată spre confidențialitate, construită în Kotlin, Jetpack Compose și Material 3, gândită să elimine stresul regăsirii mașinii parcate în orașe aglomerate sau parcări supraetajate.',
      highlights: [
        'Salvează automat locul de parcare prin BluetoothDisconnectReceiver în momentul opririi motorului.',
        'Hartă interactivă OpenStreetMap (osmdroid) cu traseu pietonal live și adresă geocodată invers, fără chei API proprietare.',
        'Captură foto CameraX și editor integrat pentru adnotări (săgeată, cerc, text) ca să marchezi etajul sau stâlpul.',
        'Timer pentru parcarea cu plată cu indicator circular Material 3 și alerte exacte cu 10 minute înainte de expirare.',
        'Busolă pietonală live („Guide to Car”) bazată pe senzori Rotation Vector și localizare completă Engleză & Română.'
      ]
    }
  },
  ainavassist: {
    image: 'images/projects/ainavassist.webp',
    repoUrl: 'https://github.com/stan4695/AINavAssist',
    tech: ['Kotlin', 'YOLOv10n', 'PyTorch', 'TFLite', 'OpenCV', 'ESP32', 'Bluetooth', 'Android TTS', 'CVAT'],
    en: {
      category: "Bachelor's Thesis • AI & Android • 2025",
      title: 'AINavAssist — Assistive Obstacle Detection System',
      description:
        "Developed as my Bachelor's thesis at ETTI Bucharest to help visually impaired pedestrians navigate urban environments safely through real-time computer vision, hardware distance telemetry, and multimodal guidance.",
      highlights: [
        'Custom-trained YOLOv10n model exported to TensorFlow Lite for real-time on-device detection of benches, trash bins, tree trunks, bushes, fences, and pillars.',
        'Directional spatial awareness classifying detected obstacles relative to the user (left, right, or straight ahead).',
        'Live ultrasonic distance telemetry streamed over Bluetooth from an external ESP32 sensor module.',
        'Multimodal feedback combining Android Text-to-Speech (TTS) audio alerts with distance-adaptive haptic vibration intensity.',
        'Configurable confidence threshold, toggleable TTS/vibration modes, and optional GPU delegate acceleration.'
      ]
    },
    ro: {
      category: 'Lucrare de licență • AI & Android • 2025',
      title: 'AINavAssist — Sistem AI de detecție a obstacolelor',
      description:
        'Proiect de licență dezvoltat la ETTI București pentru a sprijini persoanele cu deficiențe de vedere să se deplaseze mai sigur, combinând computer vision în timp real, senzori hardware de distanță și ghidare multimodală.',
      highlights: [
        'Model YOLOv10n antrenat custom și exportat în TensorFlow Lite pentru detecția on-device a băncilor, coșurilor, copacilor, gardurilor și stâlpilor.',
        'Indică poziția obstacolelor față de utilizator (stânga, dreapta sau în față).',
        'Primește distanța în timp real prin Bluetooth de la senzori ultrasonici conectați la un microcontroler ESP32.',
        'Feedback multimodal: mesaje vocale Android Text-to-Speech (TTS) și vibrații variabile în funcție de distanța până la obstacol.',
        'Prag de confidență reglabil, opțiuni pentru TTS/vibrații și accelerare GPU opțională.'
      ]
    }
  },
  'music-store': {
    image: 'images/projects/music-store.webp',
    repoUrl: 'https://github.com/stan4695/music_store_admin_web',
    tech: ['Java', 'JSP', 'Apache Tomcat 10', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap'],
    en: {
      category: 'Full-Stack Web Dashboard • 2025',
      title: 'Music Store Admin Web',
      description:
        "A responsive web administration suite built with JavaServer Pages (JSP), Apache Tomcat 10, and MySQL for end-to-end management of a music store's catalog, customers, and orders.",
      highlights: [
        'Secure user registration and login system with hashed password storage (no plain-text credentials).',
        'Role-based access control separating Administrator management privileges from standard customer views.',
        'Full CRUD workflows for albums, client profiles, customer orders, and transaction/sales history.',
        'Interactive clickable table headers allowing ascending/descending column sorting across datasets.'
      ]
    },
    ro: {
      category: 'Dashboard Web Full-Stack • 2025',
      title: 'Music Store Admin Web',
      description:
        'Platformă web responsive de administrare construită cu JavaServer Pages (JSP), Apache Tomcat 10 și MySQL pentru gestionarea completă a catalogului de albume, clienților și comenzilor unui magazin de muzică.',
      highlights: [
        'Sistem sigur de înregistrare și autentificare cu parole stocate exclusiv sub formă de hash.',
        'Control al accesului bazat pe roluri (RBAC) care separă drepturile de administrator de cele ale utilizatorilor obișnuiți.',
        'Operații CRUD complete pentru produse (albume), clienți, comenzi și istoricul tranzacțiilor.',
        'Sortare dinamică crescătoare/descrescătoare direct din antetul fiecărei coloane de tabel.'
      ]
    }
  },
  'obstacle-avoidance': {
    image: 'images/projects/obstacle-avoidance.webp',
    repoUrl: 'https://github.com/stan4695/Obstacle-Detection-Avoidance-System',
    tech: ['C++', 'Intel Galileo Gen 2', 'Arduino IDE', 'HC-SR04 Ultrasonic', 'NPN Transistors', 'DC Motors'],
    en: {
      category: 'Embedded Robotics • 2024',
      title: 'Autonomous Obstacle Detection & Avoidance System',
      description:
        'An autonomous robotic chassis engineered around an Intel Galileo Gen 2 board and three HC-SR04 ultrasonic sensors to detect nearby barriers and dynamically calculate collision-free maneuvers.',
      highlights: [
        'Three-directional ultrasonic sensing array (front and sides) continuously measuring obstacle distance via time-of-flight.',
        'Custom transistor-switched DC motor control circuitry with diode protection and noise-filtering capacitors.',
        'Reactive steering algorithm that pivots away from blocked corridors and executes a 180° turnaround when boxed in.',
        'Complete engineering documentation including functional block diagrams, electrical schematics, and firmware flowcharts.'
      ]
    },
    ro: {
      category: 'Robotică Embedded • 2024',
      title: 'Sistem autonom de detecție și evitare obstacole',
      description:
        'Șasiu robotic autonom construit în jurul plăcii Intel Galileo Gen 2 și a trei senzori ultrasonici HC-SR04 pentru detectarea obstacolelor și calcularea dinamică a manevrelor de ocolire.',
      highlights: [
        'Rețea de trei senzori ultrasonici (față și laterale) care măsoară continuu distanța față de obstacole.',
        'Circuit de comandă a motoarelor DC cu tranzistoare NPN, diode de protecție și condensatoare de filtrare.',
        'Algoritm reactiv de direcție care ocolește zonele blocate și efectuează întoarcere la 180° când toate direcțiile sunt obstrucționate.',
        'Documentație tehnică completă: schemă bloc funcțională, schemă electrică și organigramă software.'
      ]
    }
  },
  'esp32-iot': {
    image: 'images/projects/esp32-iot.webp',
    repoUrl: 'https://github.com/stan4695/ESP32_Bluetooth_Wi-Fi_Communication',
    demoUrl: 'https://youtube.com/shorts/0N3MIIEZQ2g',
    tech: ['C++', 'ESP32', 'Wi-Fi HTTP Client', 'Bluetooth Serial', 'Arduino IDE', 'REST API'],
    en: {
      category: 'IoT & Wireless Communication • 2024',
      title: 'ESP32 Wi-Fi & Bluetooth Communication Bridge',
      description:
        'Dual-mode embedded firmware on an ESP32 microcontroller demonstrating seamless cloud-to-edge wireless bridging between a remote HTTP REST API over Wi-Fi and a mobile companion client over Bluetooth.',
      highlights: [
        'Connects securely to local Wi-Fi networks and queries remote REST API endpoints for structured episode datasets.',
        'Parses incoming responses on-chip and transmits formatted payloads to a paired Android phone via Bluetooth Serial.',
        'Designed as a modular IoT communication gateway pattern applicable to remote telemetry and smart-device relays.'
      ]
    },
    ro: {
      category: 'IoT & Comunicații Wireless • 2024',
      title: 'ESP32 Wi-Fi & Bluetooth Communication Bridge',
      description:
        'Firmware embedded dual-mode pe microcontrolerul ESP32 care demonstrează puntea wireless dintre un REST API HTTP accesat prin Wi-Fi și o aplicație mobilă conectată prin Bluetooth.',
      highlights: [
        'Se conectează la rețeaua Wi-Fi locală și interoghează un REST API extern pentru preluarea datelor structurate.',
        'Parsează răspunsurile direct pe microcontroler și transmite payload-uri formatate către telefon prin Bluetooth Serial.',
        'Arhitectură modulară de tip gateway IoT, aplicabilă pentru telemetrie și relee inteligente.'
      ]
    }
  },
  'crud-app': {
    image: 'images/projects/crud-app.webp',
    repoUrl: 'https://github.com/stan4695/CRUD-App',
    tech: ['Java', 'JavaFX', 'FXML', 'Scene Builder', 'MySQL', 'JDBC'],
    en: {
      category: 'Desktop Application • 2025',
      title: 'Telecom CRUD Management App (JavaFX)',
      description:
        'A desktop database management system built with JavaFX, FXML, and MySQL to model and manage a Many-to-Many relational schema connecting telecom subscribers, providers, and active subscriptions.',
      highlights: [
        'Clean relational schema with foreign-key integrity linking subscribers, telecom companies, and a junction subscriptions table.',
        'Structured MVC architecture separating database operations (DBOperations), view controllers, and domain model classes.',
        'Complete Create, Read, Update, and Delete workflows with an intuitive Scene Builder FXML graphical interface.'
      ]
    },
    ro: {
      category: 'Aplicație Desktop • 2025',
      title: 'Aplicație Desktop CRUD Telecom (JavaFX)',
      description:
        'Sistem desktop de gestiune a bazelor de date construit în JavaFX, FXML și MySQL pentru modelarea și administrarea unei relații Many-to-Many între abonați, operatori telecom și abonamente.',
      highlights: [
        'Schemă relațională curată cu integritate referențială prin chei străine și tabelă intermediară de legătură.',
        'Arhitectură MVC clară ce separă operațiile DB (DBOperations), controllerele și modelele de domeniu.',
        'Operații complete de creare, vizualizare, actualizare și ștergere printr-o interfață grafică intuitivă FXML.'
      ]
    }
  },
  'web-database': {
    image: 'images/projects/web-database.webp',
    repoUrl: 'https://github.com/stan4695/Web-Database-Interface',
    tech: ['Java', 'JSP', 'JavaBeans', 'HTML5', 'CSS3', 'MySQL', 'Apache Tomcat 10'],
    en: {
      category: 'Web & Relational Database • 2024',
      title: 'Web Database Interface',
      description:
        'A server-rendered relational database interface built on JavaServer Pages (JSP), modular JavaBeans, and MySQL running on Apache Tomcat 10.',
      highlights: [
        'Dedicated JavaBean data-access layer encapsulating MySQL JDBC connectivity and full CRUD SQL operations.',
        'Multi-view JSP web interface styled with clean HTML5 and CSS3 for viewing, inserting, updating, and deleting records.',
        'Includes structured academic documentation covering database modeling and server deployment.'
      ]
    },
    ro: {
      category: 'Web & Baze de date relaționale • 2024',
      title: 'Interfață Web pentru Baze de Date',
      description:
        'Interfață web server-side pentru gestionarea unei baze de date relaționale, implementată cu JavaServer Pages (JSP), JavaBeans modulare și MySQL pe Apache Tomcat 10.',
      highlights: [
        'Strat dedicat de acces la date prin JavaBean care încapsulează conectivitatea JDBC MySQL și operațiile CRUD.',
        'Interfață JSP multi-pagină stilizată cu HTML5 și CSS3 pentru vizualizarea, adăugarea, modificarea și ștergerea datelor.',
        'Include documentație tehnică detaliată privind modelarea bazei de date și configurarea serverului.'
      ]
    }
  }
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTech = document.getElementById('modalTech');
  const modalActions = document.getElementById('modalActions');

  if (!modal) return;

  let lastTrigger = null;

  const createActionLink = (href, className, iconClass, label) => {
    const link = document.createElement('a');
    try {
      const parsed = new URL(href);
      if (parsed.protocol !== 'https:') return null;
      link.href = parsed.href;
    } catch {
      return null;
    }
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = className;

    const icon = document.createElement('i');
    icon.className = iconClass;
    icon.setAttribute('aria-hidden', 'true');
    const span = document.createElement('span');
    span.textContent = label;
    link.append(icon, span);
    return link;
  };

  const openModal = (projectId, triggerEl) => {
    const project = PROJECT_DETAILS[projectId];
    if (!project) return;
    const loc = project[currentLang] || project.en;

    lastTrigger = triggerEl || null;

    modalImg.src = project.image;
    modalImg.alt = loc.title;
    modalCategory.textContent = loc.category;
    modalTitle.textContent = loc.title;
    modalDesc.textContent = loc.description;

    modalHighlights.replaceChildren();
    loc.highlights.forEach((item) => {
      const li = document.createElement('li');
      const icon = document.createElement('i');
      icon.className = 'fa-solid fa-circle-check';
      icon.setAttribute('aria-hidden', 'true');
      const span = document.createElement('span');
      span.textContent = item;
      li.append(icon, span);
      modalHighlights.appendChild(li);
    });

    modalTech.replaceChildren();
    project.tech.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tag;
      modalTech.appendChild(span);
    });

    modalActions.replaceChildren();
    const repoLink = createActionLink(
      project.repoUrl,
      'btn btn--primary',
      'fa-brands fa-github',
      t('modal.viewGithub')
    );
    if (repoLink) modalActions.appendChild(repoLink);

    if (project.demoUrl) {
      const demoLink = createActionLink(
        project.demoUrl,
        'btn btn--secondary',
        'fa-brands fa-youtube',
        t('modal.watchDemo')
      );
      if (demoLink) modalActions.appendChild(demoLink);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.openProject, btn);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* ---------- 11. Copy Email & Toast Utility ---------- */
let toastTimeout = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2800);
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  if (!btn) return;

  const setCopyButtonContent = (iconClass, text) => {
    const icon = document.createElement('i');
    icon.className = iconClass;
    icon.setAttribute('aria-hidden', 'true');
    const span = document.createElement('span');
    span.textContent = text;
    btn.replaceChildren(icon, span);
  };

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email || 'scatalin800@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }

    btn.classList.add('is-copied');
    setCopyButtonContent('fa-solid fa-check', t('contact.copied'));
    showToast(t('toast.emailCopied'));

    setTimeout(() => {
      btn.classList.remove('is-copied');
      setCopyButtonContent('fa-regular fa-copy', t('contact.copy'));
    }, 2400);
  });
}

/* ---------- 12. Fully Functional, Server-Protected Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const formContainer = document.getElementById('contactFormContainer');
  const successPanel = document.getElementById('formSuccessPanel');
  const successSummary = document.getElementById('successSummary');
  const sendAnotherBtn = document.getElementById('sendAnotherBtn');
  const errorBanner = document.getElementById('formErrorBanner');

  const nameInput = document.getElementById('nameInput');
  const emailInput = document.getElementById('emailInput');
  const subjectInput = document.getElementById('subjectInput');
  const messageInput = document.getElementById('messageInput');
  const botField = document.getElementById('botField');
  const charCount = document.getElementById('charCount');

  const submitBtn = document.getElementById('submitBtn');
  const submitIcon = document.getElementById('submitIcon');
  const submitText = document.getElementById('submitText');
  const topicChips = document.querySelectorAll('.topic-chip');

  const TARGET_EMAIL = 'scatalin800@gmail.com';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
  const FORM_LOADED_AT = Date.now();
  const COOLDOWN_MS = 30 * 60 * 1000; // 30 minutes (authoritative check runs server-side on Netlify Edge)
  const COOLDOWN_KEY = 'portfolio-last-submit';

  const sanitizeText = (value, maxLen) =>
    String(value || '')
      .replace(CONTROL_CHARS_REGEX, '')
      .trim()
      .slice(0, maxLen);

  // Quick topic selection (uses current translated text)
  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      topicChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      subjectInput.value = chip.textContent.trim();
      validateField(subjectInput);
      messageInput.focus();
    });
  });

  const updateCharCount = () => {
    if (charCount) {
      charCount.textContent = `${messageInput.value.length} / 2000`;
    }
  };
  messageInput.addEventListener('input', updateCharCount);
  updateCharCount();

  const validateField = (input) => {
    const group = input.closest('.form-group');
    const val = input.value.trim();
    let valid = true;

    if (input === nameInput) {
      valid = val.length >= 2;
    } else if (input === emailInput) {
      valid = EMAIL_REGEX.test(val);
    } else if (input === subjectInput) {
      valid = val.length >= 3;
    } else if (input === messageInput) {
      valid = val.length >= 10;
    }

    if (group) {
      group.classList.toggle('has-error', !valid);
    }
    input.classList.toggle('is-invalid', !valid);
    input.classList.toggle('is-valid', valid);
    return valid;
  };

  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.value.trim().length > 0 || input.classList.contains('is-invalid')) {
        validateField(input);
      }
    });
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateField(input);
      }
    });
  });

  const setLoading = (isLoading) => {
    submitBtn.disabled = isLoading;
    if (isLoading) {
      submitIcon.className = 'fa-solid fa-spinner fa-spin';
      submitText.textContent = t('contact.sending');
    } else {
      submitIcon.className = 'fa-solid fa-paper-plane';
      submitText.textContent = t('contact.submit');
    }
  };

  const hideErrorBanner = () => {
    errorBanner.classList.remove('is-visible');
    errorBanner.replaceChildren();
  };

  const showSimpleError = (titleText, descText) => {
    const wrapper = document.createElement('div');
    const strong = document.createElement('strong');
    const warnIcon = document.createElement('i');
    warnIcon.className = 'fa-solid fa-triangle-exclamation';
    warnIcon.setAttribute('aria-hidden', 'true');
    strong.append(warnIcon, document.createTextNode(` ${titleText}`));

    const desc = document.createElement('p');
    desc.className = 'form-status__desc';
    desc.textContent = descText;

    wrapper.append(strong, desc);
    errorBanner.replaceChildren(wrapper);
    errorBanner.classList.add('is-visible');
  };

  const showFallbackError = (payload) => {
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
    const mailtoBody = encodeURIComponent(
      `Hi Catalin,\n\n${payload.message}\n\nBest regards,\n${payload.name} (${payload.email})`
    );
    const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

    const isRo = currentLang === 'ro';
    const wrapper = document.createElement('div');

    const strong = document.createElement('strong');
    const warnIcon = document.createElement('i');
    warnIcon.className = 'fa-solid fa-triangle-exclamation';
    warnIcon.setAttribute('aria-hidden', 'true');
    strong.append(
      warnIcon,
      document.createTextNode(
        isRo
          ? ' Serviciul de email nu a putut fi contactat momentan.'
          : ' Could not reach the mail service right now.'
      )
    );

    const desc = document.createElement('p');
    desc.className = 'form-status__desc';
    desc.textContent = isRo
      ? 'Poți trimite mesajul pre-completat direct din aplicația ta de email sau îl poți copia în clipboard.'
      : 'You can send your pre-filled message immediately via your email app or copy it to clipboard.';

    const actions = document.createElement('div');
    actions.className = 'form-status__actions';

    const mailtoLink = document.createElement('a');
    mailtoLink.href = mailtoHref;
    mailtoLink.className = 'btn btn--primary btn--sm';
    const mailIcon = document.createElement('i');
    mailIcon.className = 'fa-solid fa-envelope-open-text';
    mailIcon.setAttribute('aria-hidden', 'true');
    mailtoLink.append(
      mailIcon,
      document.createTextNode(isRo ? ' Deschide în aplicația de email' : ' Open Pre-Filled Email')
    );

    const copyDraftBtn = document.createElement('button');
    copyDraftBtn.type = 'button';
    copyDraftBtn.className = 'btn btn--secondary btn--sm';
    const copyIcon = document.createElement('i');
    copyIcon.className = 'fa-regular fa-copy';
    copyIcon.setAttribute('aria-hidden', 'true');
    copyDraftBtn.append(
      copyIcon,
      document.createTextNode(isRo ? ' Copiază mesajul' : ' Copy Message')
    );

    copyDraftBtn.addEventListener('click', async () => {
      const draft = `To: ${TARGET_EMAIL}\nSubject: ${payload.subject}\nFrom: ${payload.name} <${payload.email}>\n\n${payload.message}`;
      try {
        await navigator.clipboard.writeText(draft);
        showToast(t('toast.draftCopied'));
      } catch {
        showToast(t('toast.draftManual'));
      }
    });

    actions.append(mailtoLink, copyDraftBtn);
    wrapper.append(strong, desc, actions);
    errorBanner.replaceChildren(wrapper);
    errorBanner.classList.add('is-visible');
  };

  const isLocalhost = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);

  const sendViaNetlifyForms = async (payload) => {
    if (isLocalhost) return { ok: false, status: 0, data: null, retryAfterHeader: 0 };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    try {
      const encoded = new URLSearchParams({
        'form-name': 'contact',
        'bot-field': '',
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
        signal: controller.signal
      });
      clearTimeout(timer);

      let data = null;
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        try {
          data = await res.json();
        } catch {
          data = null;
        }
      }

      const retryAfterHeader = Number(res.headers.get('retry-after') || 0);
      return { ok: res.ok, status: res.status, data, retryAfterHeader };
    } catch {
      clearTimeout(timer);
      return { ok: false, status: 0, data: null, retryAfterHeader: 0 };
    }
  };

  const formatCooldownNotice = (minutes) => {
    if (currentLang === 'ro') {
      return {
        title: 'Limită de trimitere activă (30 de minute).',
        desc: `Pentru protecție anti-spam, se poate trimite un singur mesaj la fiecare 30 de minute. Te rog încearcă din nou peste aproximativ ${minutes} ${minutes === 1 ? 'minut' : 'minute'}.`
      };
    }
    return {
      title: 'Rate limit active (30-minute cooldown).',
      desc: `For spam protection, only one message every 30 minutes is allowed. Please try again in about ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.`
    };
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideErrorBanner();

    if (botField && botField.value.trim() !== '') {
      return;
    }
    if (Date.now() - FORM_LOADED_AT < 1500) {
      showSimpleError(
        currentLang === 'ro' ? 'Așteaptă o clipă.' : 'Please wait a moment.',
        currentLang === 'ro'
          ? 'Verifică mesajul o secundă înainte de trimitere.'
          : 'Take a second to review your message before sending.'
      );
      return;
    }

    // Friendly local hint (authoritative 30-min lock is enforced server-side on Netlify Edge)
    try {
      const lastSent = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
      const remainingMs = COOLDOWN_MS - (Date.now() - lastSent);
      if (lastSent > 0 && remainingMs > 0) {
        const notice = formatCooldownNotice(Math.max(1, Math.ceil(remainingMs / 60000)));
        showSimpleError(notice.title, notice.desc);
        return;
      }
    } catch {
      // ignore storage errors
    }

    const vName = validateField(nameInput);
    const vEmail = validateField(emailInput);
    const vSubject = validateField(subjectInput);
    const vMessage = validateField(messageInput);

    if (!vName || !vEmail || !vSubject || !vMessage) {
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const payload = {
      name: sanitizeText(nameInput.value, 100),
      email: sanitizeText(emailInput.value, 150),
      subject: sanitizeText(subjectInput.value, 160),
      message: sanitizeText(messageInput.value, 2000)
    };

    setLoading(true);
    const result = await sendViaNetlifyForms(payload);
    setLoading(false);

    if (result.ok) {
      try {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        // ignore storage errors
      }
      formContainer.classList.add('is-hidden-panel');
      if (successSummary) {
        successSummary.textContent =
          currentLang === 'ro'
            ? `Mulțumesc, ${payload.name}! Mesajul tău despre „${payload.subject}” a fost trimis către Cătălin. Vei primi un răspuns la ${payload.email} în curând.`
            : `Thanks, ${payload.name}! Your message regarding "${payload.subject}" has been sent to Catalin. Expect a reply at ${payload.email} soon.`;
      }
      successPanel.classList.add('is-visible');
      showToast(t('toast.sent'));
    } else if (result.status === 429) {
      const retrySeconds =
        (result.data && Number(result.data.retryAfterSeconds)) ||
        result.retryAfterHeader ||
        1800;
      const retryMinutes = Math.max(1, Math.ceil(retrySeconds / 60));
      try {
        const syntheticLastSent = Date.now() - Math.max(0, COOLDOWN_MS - retrySeconds * 1000);
        localStorage.setItem(COOLDOWN_KEY, String(syntheticLastSent));
      } catch {
        // ignore storage errors
      }
      const notice = formatCooldownNotice(retryMinutes);
      showSimpleError(notice.title, notice.desc);
    } else if (result.status === 400 || result.status === 403 || result.status === 413) {
      showSimpleError(
        currentLang === 'ro' ? 'Mesajul nu a putut fi acceptat.' : 'Submission could not be accepted.',
        (result.data && result.data.message) ||
          (currentLang === 'ro'
            ? 'Te rog verifică datele introduse și încearcă din nou.'
            : 'Please review your inputs and try again.')
      );
    } else {
      showFallbackError(payload);
    }
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
      form.reset();
      updateCharCount();
      topicChips.forEach((c) => c.classList.remove('is-selected'));
      form.querySelectorAll('.form-input').forEach((input) => {
        input.classList.remove('is-valid', 'is-invalid');
      });
      form.querySelectorAll('.form-group').forEach((group) => {
        group.classList.remove('has-error');
      });
      hideErrorBanner();
      successPanel.classList.remove('is-visible');
      formContainer.classList.remove('is-hidden-panel');
      nameInput.focus();
    });
  }
}

/* ---------- 13. Dynamic Year ---------- */
function initCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
