// ===== i18n dictionary =====
// Proper nouns, tech names, and the "PASSED" / "BUILD: PASSING" status chips
// are intentionally left untranslated (same convention as real test reports).

const MONTHS = {
  tr: ['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'],
  en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  nl: ['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'],
  fr: ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],
  es: ['ene.','feb.','mar.','abr.','may.','jun.','jul.','ago.','sept.','oct.','nov.','dic.'],
  'pt-BR': ['jan.','fev.','mar.','abr.','mai.','jun.','jul.','ago.','set.','out.','nov.','dez.'],
  ar: ['ينا','فبر','مار','أبر','ماي','يون','يول','أغس','سبت','أكت','نوف','ديس'],
};

const PRESENT_WORD = {
  tr: 'Devam Ediyor',
  en: 'Present',
  nl: 'Heden',
  fr: 'Présent',
  es: 'Presente',
  'pt-BR': 'Atual',
  ar: 'حتى الآن',
};

// Terminal line "types" stay fixed across languages; only text changes.
const TERMINAL_TYPES = ['prompt','out','prompt','out','prompt','out','ok'];

const TERMINAL_TEXT = {
  tr: [
    '$ whoami',
    '→ İbrahim Kaya — Kıdemli Test Otomasyon Mühendisi',
    '$ cat career.log',
    '→ 14+ yıl · e-ticaret, telekom, fintek',
    '$ run test-suite --scope=career',
    '→ 6 senaryo çalıştırıldı, 6 başarılı',
    '✓ BUILD: PASSING',
  ],
  en: [
    '$ whoami',
    '→ İbrahim Kaya — Senior Test Automation Engineer',
    '$ cat career.log',
    '→ 14+ years · e-commerce, telecom, fintech',
    '$ run test-suite --scope=career',
    '→ 6 scenarios run, 6 passed',
    '✓ BUILD: PASSING',
  ],
  nl: [
    '$ whoami',
    '→ İbrahim Kaya — Senior Test Automation Engineer',
    '$ cat career.log',
    '→ 14+ jaar · e-commerce, telecom, fintech',
    '$ run test-suite --scope=career',
    "→ 6 scenario's uitgevoerd, 6 geslaagd",
    '✓ BUILD: PASSING',
  ],
  fr: [
    '$ whoami',
    '→ İbrahim Kaya — Ingénieur Senior en Automatisation de Tests',
    '$ cat career.log',
    '→ 14+ ans · e-commerce, télécom, fintech',
    '$ run test-suite --scope=career',
    '→ 6 scénarios exécutés, 6 réussis',
    '✓ BUILD: PASSING',
  ],
  es: [
    '$ whoami',
    '→ İbrahim Kaya — Ingeniero Senior de Automatización de Pruebas',
    '$ cat career.log',
    '→ 14+ años · comercio electrónico, telecom, fintech',
    '$ run test-suite --scope=career',
    '→ 6 escenarios ejecutados, 6 superados',
    '✓ BUILD: PASSING',
  ],
  'pt-BR': [
    '$ whoami',
    '→ İbrahim Kaya — Engenheiro Sênior de Automação de Testes',
    '$ cat career.log',
    '→ 14+ anos · e-commerce, telecom, fintech',
    '$ run test-suite --scope=career',
    '→ 6 cenários executados, 6 aprovados',
    '✓ BUILD: PASSING',
  ],
  ar: [
    '$ whoami',
    '→ إبراهيم كايا — مهندس أول لأتمتة الاختبارات',
    '$ cat career.log',
    '→ أكثر من 14 عامًا · تجارة إلكترونية، اتصالات، تقنية مالية',
    '$ run test-suite --scope=career',
    '→ تم تنفيذ 6 سيناريوهات، ونجحت 6',
    '✓ BUILD: PASSING',
  ],
};

const translations = {

tr: {
  'nav.about': 'Hakkımda', 'nav.experience': 'Deneyim', 'nav.skills': 'Yetenekler',
  'nav.education': 'Eğitim', 'nav.contact': 'İletişim', 'nav.status': 'Müsait',

  'hero.eyebrow': '@software-test-engineer · İstanbul, Türkiye',
  'hero.role': 'Kıdemli Test Otomasyon Mühendisi',
  'hero.desc': '14+ yıldır e-ticaret, telekom ve fintek alanlarında yazılımların doğru çalıştığını kanıtlayan test senaryoları yazıyor, otomasyon çatıları kuruyor ve ekiplere bu işi öğretiyorum.',
  'hero.cta1': 'Deneyimi Gör', 'hero.cta2': 'İletişime Geç',
  'hero.stat1': 'Yıl Deneyim', 'hero.stat2': 'Şirket / Ekip', 'hero.stat3': 'Araç & Teknoloji', 'hero.stat4': 'Dil Seçeneği',

  'about.title': 'Kaliteyi ölçülebilir kılmak',
  'about.text': 'Kalite güvencesi ve yazılım testinde 14 yılı aşkın deneyime sahip, detaylara önem veren bir Test Mühendisiyim. Manuel ve otomatik testler için test planlama, senaryo tasarımı ve test yürütme konusunda uzmanım; çalışma alanlarım arasında e-ticaret, telekom ve fintek yer alıyor. Hataları tespit edip belgelemek, çözüme kadar takip etmek ve ürün kalitesini güvence altına almak günlük işimin merkezinde. Çapraz fonksiyonlu ekiplerle birlikte çalışarak yüksek kaliteli yazılım ürünleri teslim ediyor, junior mühendislere birebir mentorluk yaparak test otomasyonunu profesyonel bir disiplin olarak öğretiyorum.',
  'about.langLabel': 'Konuştuğum Diller', 'about.linksLabel': 'Bağlantılar',
  'about.lang1': 'Türkçe', 'about.lang2': 'İngilizce', 'about.lang3': 'Hollandaca',

  'experience.title': 'Test çalıştırma günlüğü',
  'experience.sub': 'En yeniden en eskiye, kariyerimdeki her rol bir test kaydı gibi.',

  'exp.c1.role': 'Kıdemli Test Otomasyon Mühendisi', 'exp.c1.meta': 'SoftPOS Uygulama Ekibi · İstanbul',
  'exp.c1.b1': '"SoftPOS" projesinin test otomasyonunu sıfırdan kurup bakımını üstlendi.',
  'exp.c1.b2': 'Windows, MacOS, Linux ve Ubuntu ortamlarında test altyapısı işletti.',
  'exp.c1.b3': 'Pair programming ve birebir mentorluklarla junior mühendislere otomasyon öğretti.',

  'exp.c2.role': 'Kıdemli Yazılım Test Otomasyon Mühendisi', 'exp.c2.meta': 'Mobil ve Web Test Otomasyon Ekibi · İstanbul',
  'exp.c2.b1': 'Dijital Pazarlama, Online Self-Servis, CRM ve PRM sistemleri için Vodafone projelerinin test otomasyonunu tamamladı.',
  'exp.c2.b2': 'Agile scrum ritüellerine (planlama, refinement, review, retrospektif) aktif katıldı.',
  'exp.c2.b3': 'Junior mühendislere pair programming ile otomasyon mühendisliği öğretti.',

  'exp.c3.role': 'Yazılım QA Lead', 'exp.c3.meta': 'Payment Squad, Digital Asset Tribe · İstanbul',
  'exp.c3.b1': 'API backend (mikroservisler), web ("Online Self-Servis") ve mobil ("Vodafone Yanımda") için test senaryoları tasarlayıp hata raporladı.',
  'exp.c3.b2': "Payment Systems Squad'da \"Vodafone Yanımda\" ve \"Online Self-Servis\" projelerini başarıyla hayata geçirdi.",
  'exp.c3.b3': 'Pair testing ile junior mühendislere test disiplinini öğretti.',

  'exp.c4.role': 'Kıdemli Yazılım Test Mühendisi', 'exp.c4.meta': 'İstanbul',
  'exp.c4.b1': 'Siebel CRM sistemi için test senaryoları oluşturdu, testleri yürüttü ve hataları raporladı.',
  'exp.c4.b2': 'Teknik dokümantasyondan test senaryoları üretti.',
  'exp.c4.b3': 'Daily standup, sprint planlama, refinement ve retrospektiflere düzenli katıldı.',

  'exp.c5.role': 'Yazılım Test Mühendisi', 'exp.c5.meta': 'Focus on Channel · İstanbul',
  'exp.c5.b1': '"Focus on Channel" için test senaryoları oluşturdu, testleri yürüttü ve hata raporladı.',
  'exp.c5.b2': 'Geliştirme ekibiyle birlikte yeni özelliklerin başarıyla hayata geçirilmesine katkı sağladı.',

  'exp.c6.role': 'Yazılım Test Mühendisi', 'exp.c6.meta': 'Çağrı Merkezi Ürünleri · İstanbul',
  'exp.c6.b1': 'Çağrı merkezi ürünleri için test senaryoları oluşturdu, testleri yürüttü ve hata raporladı.',
  'exp.c6.b2': 'Test yürütme sonuçlarını belgeledi ve raporladı.',

  'skills.title': 'Araç kutusu',
  'skills.sub': 'Etiketler Cucumber/Gherkin sözdizimine göre gruplanmıştır — her grup bir test paketi.',
  'skills.cat1': '@test-otomasyonu', 'skills.cat2': '@diller', 'skills.cat3': '@veritabanlari',
  'skills.cat4': '@devops-ci-cd', 'skills.cat5': '@qa-proje-yonetimi', 'skills.cat6': '@protokoller',

  'education.title': 'Öğrenim geçmişi',
  'edu.d1.degree': 'Yüksek Lisans', 'edu.d1.field': 'Yönetim Bilişim Sistemleri',
  'edu.d2.degree': 'Lisans', 'edu.d2.field': 'İşletme Yönetimi',
  'edu.d3.degree': 'Önlisans', 'edu.d3.field': 'Bilgisayar Programcılığı',
  'edu.d4.degree': 'Lise Diploması', 'edu.d4.field': 'Bilgisayar Yazılımı',
  'city.istanbul': 'İstanbul',

  'contact.title': 'Bir sonraki test paketine geçelim',
  'contact.sub': 'Yeni bir rol, proje veya sadece bir sohbet için ulaşın — genelde hızlı dönüş yaparım.',
  'contact.emailLabel': 'E-posta', 'contact.phoneLabel': 'Telefon',
  'contact.locationLabel': 'Konum', 'contact.locationValue': 'Kağıthane, İstanbul, Türkiye',
  'contact.linkedinLabel': 'LinkedIn',
},

en: {
  'nav.about': 'About', 'nav.experience': 'Experience', 'nav.skills': 'Skills',
  'nav.education': 'Education', 'nav.contact': 'Contact', 'nav.status': 'Available',

  'hero.eyebrow': '@software-test-engineer · Istanbul, Turkey',
  'hero.role': 'Senior Test Automation Engineer',
  'hero.desc': "For 14+ years I've written test scenarios that prove software works as intended, built automation frameworks, and taught this craft to teams across e-commerce, telecom, and fintech.",
  'hero.cta1': 'View Experience', 'hero.cta2': 'Get in Touch',
  'hero.stat1': 'Years Experience', 'hero.stat2': 'Companies / Teams', 'hero.stat3': 'Tools & Technologies', 'hero.stat4': 'Languages Available',

  'about.title': 'Making quality measurable',
  'about.text': 'A detail-oriented Software Test Engineer with 14+ years of experience in quality assurance and software testing. I specialize in test planning, test case design, and test execution across e-commerce, telecom, and fintech. Identifying and documenting defects, tracking issues to resolution, and safeguarding product quality sit at the center of my daily work. I collaborate closely with cross-functional teams to deliver high-quality software, and mentor junior engineers one-on-one to make test automation a professional discipline.',
  'about.langLabel': 'Languages I Speak', 'about.linksLabel': 'Links',
  'about.lang1': 'Turkish', 'about.lang2': 'English', 'about.lang3': 'Dutch',

  'experience.title': 'Test execution log',
  'experience.sub': 'From most recent to oldest, every role in my career reads like a test record.',

  'exp.c1.role': 'Senior Test Automation Engineer', 'exp.c1.meta': 'SoftPOS Application Team · Istanbul',
  'exp.c1.b1': 'Built the test automation for the "SoftPOS" project from scratch and maintained it.',
  'exp.c1.b2': 'Operated the test infrastructure across Windows, MacOS, Linux, and Ubuntu environments.',
  'exp.c1.b3': 'Taught automation to junior engineers through pair programming and one-on-one mentoring.',

  'exp.c2.role': 'Senior Software Test Automation Engineer', 'exp.c2.meta': 'Mobile and Web Test Automation Team · Istanbul',
  'exp.c2.b1': 'Completed test automation for Vodafone projects covering Digital Marketing, Online Self-Service, CRM, and PRM systems.',
  'exp.c2.b2': 'Actively took part in agile scrum rituals — planning, refinement, review, and retrospectives.',
  'exp.c2.b3': 'Taught automation engineering to junior engineers through pair programming.',

  'exp.c3.role': 'Software QA Lead', 'exp.c3.meta': 'Payment Squad, Digital Asset Tribe · Istanbul',
  'exp.c3.b1': 'Designed test cases and reported defects for the API backend (microservices), web ("Online Self-Service"), and mobile ("Vodafone Yanımda") platforms.',
  'exp.c3.b2': 'Successfully delivered the "Vodafone Yanımda" and "Online Self-Service" projects within the Payment Systems Squad.',
  'exp.c3.b3': 'Taught testing discipline to junior engineers through pair testing.',

  'exp.c4.role': 'Senior Software Test Engineer', 'exp.c4.meta': 'Istanbul',
  'exp.c4.b1': 'Created test cases, executed tests, and reported defects for the Siebel CRM system.',
  'exp.c4.b2': 'Derived test cases from technical documentation.',
  'exp.c4.b3': 'Regularly participated in daily standups, sprint planning, refinement, and retrospectives.',

  'exp.c5.role': 'Software Test Engineer', 'exp.c5.meta': 'Focus on Channel · Istanbul',
  'exp.c5.b1': 'Created test cases, executed tests, and reported defects for "Focus on Channel".',
  'exp.c5.b2': 'Contributed to the successful delivery of new features alongside the development squad.',

  'exp.c6.role': 'Software Test Engineer', 'exp.c6.meta': 'Call Center Products · Istanbul',
  'exp.c6.b1': 'Created test cases, executed tests, and reported defects for call center products.',
  'exp.c6.b2': 'Documented and reported test execution results.',

  'skills.title': 'Toolbox',
  'skills.sub': 'Tags are grouped Cucumber/Gherkin-style — each group is a test suite.',
  'skills.cat1': '@test-automation', 'skills.cat2': '@languages', 'skills.cat3': '@databases',
  'skills.cat4': '@devops-ci-cd', 'skills.cat5': '@qa-project-mgmt', 'skills.cat6': '@protocols',

  'education.title': 'Education history',
  'edu.d1.degree': "Master's Degree", 'edu.d1.field': 'Management Information Systems',
  'edu.d2.degree': "Bachelor's Degree", 'edu.d2.field': 'Business Management',
  'edu.d3.degree': 'Associate Degree', 'edu.d3.field': 'Computer Programming',
  'edu.d4.degree': 'High School Diploma', 'edu.d4.field': 'Computer Software',
  'city.istanbul': 'Istanbul',

  'contact.title': "Let's move to the next test suite",
  'contact.sub': 'Reach out for a new role, a project, or just a chat — I usually reply quickly.',
  'contact.emailLabel': 'Email', 'contact.phoneLabel': 'Phone',
  'contact.locationLabel': 'Location', 'contact.locationValue': 'Kağıthane, Istanbul, Turkey',
  'contact.linkedinLabel': 'LinkedIn',
},

nl: {
  'nav.about': 'Over mij', 'nav.experience': 'Ervaring', 'nav.skills': 'Vaardigheden',
  'nav.education': 'Opleiding', 'nav.contact': 'Contact', 'nav.status': 'Beschikbaar',

  'hero.eyebrow': '@software-test-engineer · Istanbul, Turkije',
  'hero.role': 'Senior Test Automation Engineer',
  'hero.desc': 'Al meer dan 14 jaar schrijf ik testscenario\'s die aantonen dat software doet wat hij moet doen, bouw ik automatiseringsraamwerken en leer ik dit vak aan teams binnen e-commerce, telecom en fintech.',
  'hero.cta1': 'Bekijk ervaring', 'hero.cta2': 'Neem contact op',
  'hero.stat1': 'Jaar ervaring', 'hero.stat2': 'Bedrijven / Teams', 'hero.stat3': 'Tools & technologieën', 'hero.stat4': 'Beschikbare talen',

  'about.title': 'Kwaliteit meetbaar maken',
  'about.text': 'Een detailgerichte Software Test Engineer met 14+ jaar ervaring in kwaliteitsborging en softwaretesten. Ik ben gespecialiseerd in testplanning, testgevalontwerp en testuitvoering binnen e-commerce, telecom en fintech. Het opsporen en documenteren van defecten, het opvolgen van issues tot een oplossing, en het bewaken van productkwaliteit staan centraal in mijn dagelijkse werk. Ik werk nauw samen met cross-functionele teams om hoogwaardige software te leveren en begeleid junior engineers persoonlijk om testautomatisering tot een professionele discipline te maken.',
  'about.langLabel': 'Talen die ik spreek', 'about.linksLabel': 'Links',
  'about.lang1': 'Turks', 'about.lang2': 'Engels', 'about.lang3': 'Nederlands',

  'experience.title': 'Testuitvoeringslogboek',
  'experience.sub': 'Van meest recent naar oudst leest elke rol in mijn carrière als een testrecord.',

  'exp.c1.role': 'Senior Test Automation Engineer', 'exp.c1.meta': 'SoftPOS-applicatieteam · Istanbul',
  'exp.c1.b1': 'Bouwde de testautomatisering voor het "SoftPOS"-project vanaf nul op en onderhield deze.',
  'exp.c1.b2': 'Beheerde de testinfrastructuur op Windows-, MacOS-, Linux- en Ubuntu-omgevingen.',
  'exp.c1.b3': 'Leerde junior engineers automatisering aan via pair programming en persoonlijke begeleiding.',

  'exp.c2.role': 'Senior Software Test Automation Engineer', 'exp.c2.meta': 'Mobile & Web Testautomatiseringsteam · Istanbul',
  'exp.c2.b1': 'Voltooide de testautomatisering voor Vodafone-projecten binnen Digital Marketing, Online Self-Service, CRM en PRM.',
  'exp.c2.b2': 'Nam actief deel aan agile scrumrituelen: planning, refinement, review en retrospectives.',
  'exp.c2.b3': 'Leerde junior engineers automatiseringsengineering via pair programming.',

  'exp.c3.role': 'Software QA Lead', 'exp.c3.meta': 'Payment Squad, Digital Asset Tribe · Istanbul',
  'exp.c3.b1': 'Ontwierp testgevallen en rapporteerde defecten voor de API-backend (microservices), web ("Online Self-Service") en mobiel ("Vodafone Yanımda").',
  'exp.c3.b2': 'Leverde de projecten "Vodafone Yanımda" en "Online Self-Service" succesvol op binnen de Payment Systems Squad.',
  'exp.c3.b3': 'Leerde junior engineers testdiscipline aan via pair testing.',

  'exp.c4.role': 'Senior Software Test Engineer', 'exp.c4.meta': 'Istanbul',
  'exp.c4.b1': 'Stelde testgevallen op, voerde tests uit en rapporteerde defecten voor het Siebel CRM-systeem.',
  'exp.c4.b2': 'Leidde testgevallen af uit technische documentatie.',
  'exp.c4.b3': 'Nam regelmatig deel aan daily standups, sprintplanning, refinement en retrospectives.',

  'exp.c5.role': 'Software Test Engineer', 'exp.c5.meta': 'Focus on Channel · Istanbul',
  'exp.c5.b1': 'Stelde testgevallen op, voerde tests uit en rapporteerde defecten voor "Focus on Channel".',
  'exp.c5.b2': 'Droeg bij aan de succesvolle oplevering van nieuwe features samen met het ontwikkelteam.',

  'exp.c6.role': 'Software Test Engineer', 'exp.c6.meta': 'Callcenterproducten · Istanbul',
  'exp.c6.b1': 'Stelde testgevallen op, voerde tests uit en rapporteerde defecten voor callcenterproducten.',
  'exp.c6.b2': 'Documenteerde en rapporteerde testuitvoeringsresultaten.',

  'skills.title': 'Toolbox',
  'skills.sub': 'Tags zijn gegroepeerd in Cucumber/Gherkin-stijl — elke groep is een testsuite.',
  'skills.cat1': '@testautomatisering', 'skills.cat2': '@talen', 'skills.cat3': '@databases',
  'skills.cat4': '@devops-ci-cd', 'skills.cat5': '@qa-projectbeheer', 'skills.cat6': '@protocollen',

  'education.title': 'Opleidingsgeschiedenis',
  'edu.d1.degree': 'Master', 'edu.d1.field': 'Management Informatiesystemen',
  'edu.d2.degree': 'Bachelor', 'edu.d2.field': 'Bedrijfsmanagement',
  'edu.d3.degree': 'Associate Degree', 'edu.d3.field': 'Computerprogrammering',
  'edu.d4.degree': 'Middelbareschooldiploma', 'edu.d4.field': 'Computersoftware',
  'city.istanbul': 'Istanbul',

  'contact.title': 'Naar de volgende testsuite',
  'contact.sub': 'Neem contact op voor een nieuwe rol, een project, of gewoon een gesprek — ik reageer meestal snel.',
  'contact.emailLabel': 'E-mail', 'contact.phoneLabel': 'Telefoon',
  'contact.locationLabel': 'Locatie', 'contact.locationValue': 'Kağıthane, Istanbul, Turkije',
  'contact.linkedinLabel': 'LinkedIn',
},

fr: {
  'nav.about': 'À propos', 'nav.experience': 'Expérience', 'nav.skills': 'Compétences',
  'nav.education': 'Formation', 'nav.contact': 'Contact', 'nav.status': 'Disponible',

  'hero.eyebrow': '@software-test-engineer · Istanbul, Turquie',
  'hero.role': 'Ingénieur Senior en Automatisation de Tests',
  'hero.desc': "Depuis plus de 14 ans, j'écris des scénarios de test qui prouvent que les logiciels fonctionnent comme prévu, je construis des frameworks d'automatisation et je transmets ce métier à des équipes dans l'e-commerce, les télécoms et la fintech.",
  'hero.cta1': "Voir l'expérience", 'hero.cta2': 'Me contacter',
  'hero.stat1': "Ans d'expérience", 'hero.stat2': 'Entreprises / Équipes', 'hero.stat3': 'Outils & technologies', 'hero.stat4': 'Langues disponibles',

  'about.title': 'Rendre la qualité mesurable',
  'about.text': "Ingénieur Test Logiciel rigoureux avec plus de 14 ans d'expérience en assurance qualité et test logiciel. Je me spécialise dans la planification des tests, la conception de scénarios de test et leur exécution dans les domaines de l'e-commerce, des télécoms et de la fintech. Identifier et documenter les anomalies, suivre leur résolution et garantir la qualité du produit sont au cœur de mon travail quotidien. Je collabore étroitement avec des équipes pluridisciplinaires pour livrer des logiciels de haute qualité, et j'accompagne individuellement des ingénieurs juniors pour faire de l'automatisation des tests une discipline professionnelle.",
  'about.langLabel': 'Langues parlées', 'about.linksLabel': 'Liens',
  'about.lang1': 'Turc', 'about.lang2': 'Anglais', 'about.lang3': 'Néerlandais',

  'experience.title': "Journal d'exécution des tests",
  'experience.sub': 'Du plus récent au plus ancien, chaque rôle de ma carrière se lit comme un enregistrement de test.',

  'exp.c1.role': 'Ingénieur Senior en Automatisation de Tests', 'exp.c1.meta': 'Équipe application SoftPOS · Istanbul',
  'exp.c1.b1': "A conçu de A à Z l'automatisation des tests du projet « SoftPOS » et en a assuré la maintenance.",
  'exp.c1.b2': "A géré l'infrastructure de test sur des environnements Windows, MacOS, Linux et Ubuntu.",
  'exp.c1.b3': "A formé des ingénieurs juniors à l'automatisation via le pair programming et le mentorat individuel.",

  'exp.c2.role': "Ingénieur Senior en Automatisation des Tests Logiciels", 'exp.c2.meta': "Équipe d'automatisation des tests mobile et web · Istanbul",
  'exp.c2.b1': "A finalisé l'automatisation des tests pour des projets Vodafone couvrant le marketing digital, le libre-service en ligne, le CRM et le PRM.",
  'exp.c2.b2': 'A participé activement aux rituels agile scrum : planification, refinement, review et rétrospectives.',
  'exp.c2.b3': "A enseigné l'ingénierie d'automatisation à des ingénieurs juniors via le pair programming.",

  'exp.c3.role': 'QA Lead Logiciel', 'exp.c3.meta': 'Payment Squad, Digital Asset Tribe · Istanbul',
  'exp.c3.b1': "A conçu des scénarios de test et signalé des anomalies pour le backend API (microservices), le web (« Online Self-Service ») et le mobile (« Vodafone Yanımda »).",
  'exp.c3.b2': 'A livré avec succès les projets « Vodafone Yanımda » et « Online Self-Service » au sein du Payment Systems Squad.',
  'exp.c3.b3': 'A enseigné la discipline du test à des ingénieurs juniors via le pair testing.',

  'exp.c4.role': 'Ingénieur Senior en Test Logiciel', 'exp.c4.meta': 'Istanbul',
  'exp.c4.b1': 'A créé des scénarios de test, exécuté les tests et signalé les anomalies du système Siebel CRM.',
  'exp.c4.b2': 'A élaboré des scénarios de test à partir de la documentation technique.',
  'exp.c4.b3': 'A participé régulièrement aux daily standups, à la planification de sprint, au refinement et aux rétrospectives.',

  'exp.c5.role': 'Ingénieur Test Logiciel', 'exp.c5.meta': 'Focus on Channel · Istanbul',
  'exp.c5.b1': 'A créé des scénarios de test, exécuté les tests et signalé les anomalies pour « Focus on Channel ».',
  'exp.c5.b2': "A contribué à la livraison réussie de nouvelles fonctionnalités avec l'équipe de développement.",

  'exp.c6.role': 'Ingénieur Test Logiciel', 'exp.c6.meta': "Produits centre d'appels · Istanbul",
  'exp.c6.b1': "A créé des scénarios de test, exécuté les tests et signalé les anomalies pour des produits de centre d'appels.",
  'exp.c6.b2': "A documenté et communiqué les résultats d'exécution des tests.",

  'skills.title': 'Boîte à outils',
  'skills.sub': 'Les tags sont regroupés façon Cucumber/Gherkin — chaque groupe est une suite de tests.',
  'skills.cat1': '@automatisation-tests', 'skills.cat2': '@langages', 'skills.cat3': '@bases-de-donnees',
  'skills.cat4': '@devops-ci-cd', 'skills.cat5': '@gestion-qa-projet', 'skills.cat6': '@protocoles',

  'education.title': 'Parcours académique',
  'edu.d1.degree': 'Master', 'edu.d1.field': "Systèmes d'Information de Gestion",
  'edu.d2.degree': 'Licence', 'edu.d2.field': "Gestion d'Entreprise",
  'edu.d3.degree': 'Diplôme Associé', 'edu.d3.field': 'Programmation Informatique',
  'edu.d4.degree': "Diplôme d'études secondaires", 'edu.d4.field': 'Logiciel Informatique',
  'city.istanbul': 'Istanbul',

  'contact.title': 'Passons à la prochaine suite de tests',
  'contact.sub': 'Contactez-moi pour un nouveau poste, un projet, ou simplement discuter — je réponds généralement vite.',
  'contact.emailLabel': 'E-mail', 'contact.phoneLabel': 'Téléphone',
  'contact.locationLabel': 'Localisation', 'contact.locationValue': 'Kağıthane, Istanbul, Turquie',
  'contact.linkedinLabel': 'LinkedIn',
},

es: {
  'nav.about': 'Acerca de', 'nav.experience': 'Experiencia', 'nav.skills': 'Habilidades',
  'nav.education': 'Educación', 'nav.contact': 'Contacto', 'nav.status': 'Disponible',

  'hero.eyebrow': '@software-test-engineer · Estambul, Turquía',
  'hero.role': 'Ingeniero Senior de Automatización de Pruebas',
  'hero.desc': 'Desde hace más de 14 años escribo escenarios de prueba que demuestran que el software funciona como debe, construyo frameworks de automatización y enseño este oficio a equipos de comercio electrónico, telecomunicaciones y fintech.',
  'hero.cta1': 'Ver experiencia', 'hero.cta2': 'Contactar',
  'hero.stat1': 'Años de experiencia', 'hero.stat2': 'Empresas / Equipos', 'hero.stat3': 'Herramientas y tecnologías', 'hero.stat4': 'Idiomas disponibles',

  'about.title': 'Hacer que la calidad sea medible',
  'about.text': 'Ingeniero de Pruebas de Software meticuloso con más de 14 años de experiencia en aseguramiento de calidad y pruebas de software. Me especializo en la planificación de pruebas, el diseño de casos de prueba y su ejecución en los ámbitos de comercio electrónico, telecomunicaciones y fintech. Identificar y documentar defectos, dar seguimiento a su resolución y salvaguardar la calidad del producto son el centro de mi trabajo diario. Colaboro estrechamente con equipos multifuncionales para entregar software de alta calidad y guío de forma individual a ingenieros junior para convertir la automatización de pruebas en una disciplina profesional.',
  'about.langLabel': 'Idiomas que hablo', 'about.linksLabel': 'Enlaces',
  'about.lang1': 'Turco', 'about.lang2': 'Inglés', 'about.lang3': 'Neerlandés',

  'experience.title': 'Registro de ejecución de pruebas',
  'experience.sub': 'De lo más reciente a lo más antiguo, cada rol de mi carrera se lee como un registro de prueba.',

  'exp.c1.role': 'Ingeniero Senior de Automatización de Pruebas', 'exp.c1.meta': 'Equipo de aplicación SoftPOS · Estambul',
  'exp.c1.b1': 'Creó desde cero la automatización de pruebas del proyecto "SoftPOS" y se encargó de su mantenimiento.',
  'exp.c1.b2': 'Gestionó la infraestructura de pruebas en entornos Windows, MacOS, Linux y Ubuntu.',
  'exp.c1.b3': 'Enseñó automatización a ingenieros junior mediante pair programming y mentoría individual.',

  'exp.c2.role': 'Ingeniero Senior de Automatización de Pruebas de Software', 'exp.c2.meta': 'Equipo de automatización de pruebas móvil y web · Estambul',
  'exp.c2.b1': 'Completó la automatización de pruebas de proyectos de Vodafone en Marketing Digital, Autoservicio en Línea, CRM y PRM.',
  'exp.c2.b2': 'Participó activamente en los rituales ágiles de scrum: planificación, refinamiento, revisión y retrospectivas.',
  'exp.c2.b3': 'Enseñó ingeniería de automatización a ingenieros junior mediante pair programming.',

  'exp.c3.role': 'Líder de QA de Software', 'exp.c3.meta': 'Payment Squad, Digital Asset Tribe · Estambul',
  'exp.c3.b1': 'Diseñó casos de prueba e informó defectos para el backend de API (microservicios), la web ("Online Self-Service") y la app móvil ("Vodafone Yanımda").',
  'exp.c3.b2': 'Entregó con éxito los proyectos "Vodafone Yanımda" y "Online Self-Service" dentro del Payment Systems Squad.',
  'exp.c3.b3': 'Enseñó disciplina de pruebas a ingenieros junior mediante pair testing.',

  'exp.c4.role': 'Ingeniero Senior de Pruebas de Software', 'exp.c4.meta': 'Estambul',
  'exp.c4.b1': 'Creó casos de prueba, ejecutó pruebas e informó defectos del sistema Siebel CRM.',
  'exp.c4.b2': 'Elaboró casos de prueba a partir de la documentación técnica.',
  'exp.c4.b3': 'Participó regularmente en daily standups, planificación de sprints, refinamiento y retrospectivas.',

  'exp.c5.role': 'Ingeniero de Pruebas de Software', 'exp.c5.meta': 'Focus on Channel · Estambul',
  'exp.c5.b1': 'Creó casos de prueba, ejecutó pruebas e informó defectos para "Focus on Channel".',
  'exp.c5.b2': 'Contribuyó a la entrega exitosa de nuevas funcionalidades junto al equipo de desarrollo.',

  'exp.c6.role': 'Ingeniero de Pruebas de Software', 'exp.c6.meta': 'Productos de centro de llamadas · Estambul',
  'exp.c6.b1': 'Creó casos de prueba, ejecutó pruebas e informó defectos de productos de centro de llamadas.',
  'exp.c6.b2': 'Documentó e informó los resultados de ejecución de pruebas.',

  'skills.title': 'Caja de herramientas',
  'skills.sub': 'Las etiquetas están agrupadas al estilo Cucumber/Gherkin — cada grupo es un conjunto de pruebas.',
  'skills.cat1': '@automatizacion-pruebas', 'skills.cat2': '@lenguajes', 'skills.cat3': '@bases-de-datos',
  'skills.cat4': '@devops-ci-cd', 'skills.cat5': '@gestion-qa-proyecto', 'skills.cat6': '@protocolos',

  'education.title': 'Historial académico',
  'edu.d1.degree': 'Maestría', 'edu.d1.field': 'Sistemas de Información Gerencial',
  'edu.d2.degree': 'Licenciatura', 'edu.d2.field': 'Administración de Empresas',
  'edu.d3.degree': 'Grado Asociado', 'edu.d3.field': 'Programación de Computadoras',
  'edu.d4.degree': 'Diploma de Bachillerato', 'edu.d4.field': 'Software de Computadoras',
  'city.istanbul': 'Estambul',

  'contact.title': 'Pasemos al siguiente conjunto de pruebas',
  'contact.sub': 'Escríbeme para un nuevo puesto, un proyecto o simplemente para charlar — normalmente respondo rápido.',
  'contact.emailLabel': 'Correo electrónico', 'contact.phoneLabel': 'Teléfono',
  'contact.locationLabel': 'Ubicación', 'contact.locationValue': 'Kağıthane, Estambul, Turquía',
  'contact.linkedinLabel': 'LinkedIn',
},

'pt-BR': {
  'nav.about': 'Sobre mim', 'nav.experience': 'Experiência', 'nav.skills': 'Habilidades',
  'nav.education': 'Formação', 'nav.contact': 'Contato', 'nav.status': 'Disponível',

  'hero.eyebrow': '@software-test-engineer · Istambul, Turquia',
  'hero.role': 'Engenheiro Sênior de Automação de Testes',
  'hero.desc': 'Há mais de 14 anos escrevo cenários de teste que comprovam que o software funciona como deveria, construo frameworks de automação e ensino essa disciplina a equipes de e-commerce, telecom e fintech.',
  'hero.cta1': 'Ver experiência', 'hero.cta2': 'Entrar em contato',
  'hero.stat1': 'Anos de experiência', 'hero.stat2': 'Empresas / Equipes', 'hero.stat3': 'Ferramentas e tecnologias', 'hero.stat4': 'Idiomas disponíveis',

  'about.title': 'Tornar a qualidade mensurável',
  'about.text': 'Engenheiro de Testes de Software detalhista, com mais de 14 anos de experiência em garantia de qualidade e testes de software. Sou especializado em planejamento de testes, design de casos de teste e execução em e-commerce, telecom e fintech. Identificar e documentar defeitos, acompanhar issues até a resolução e proteger a qualidade do produto estão no centro do meu trabalho diário. Colaboro de perto com equipes multifuncionais para entregar software de alta qualidade e oriento engenheiros juniores individualmente para transformar a automação de testes em uma disciplina profissional.',
  'about.langLabel': 'Idiomas que falo', 'about.linksLabel': 'Links',
  'about.lang1': 'Turco', 'about.lang2': 'Inglês', 'about.lang3': 'Holandês',

  'experience.title': 'Registro de execução de testes',
  'experience.sub': 'Do mais recente ao mais antigo, cada função da minha carreira é como um registro de teste.',

  'exp.c1.role': 'Engenheiro Sênior de Automação de Testes', 'exp.c1.meta': 'Equipe de aplicação SoftPOS · Istambul',
  'exp.c1.b1': 'Criou do zero a automação de testes do projeto "SoftPOS" e cuidou de sua manutenção.',
  'exp.c1.b2': 'Operou a infraestrutura de testes em ambientes Windows, MacOS, Linux e Ubuntu.',
  'exp.c1.b3': 'Ensinou automação a engenheiros juniores por meio de pair programming e mentoria individual.',

  'exp.c2.role': 'Engenheiro Sênior de Automação de Testes de Software', 'exp.c2.meta': 'Equipe de automação de testes mobile e web · Istambul',
  'exp.c2.b1': 'Concluiu a automação de testes de projetos da Vodafone em Marketing Digital, Autoatendimento Online, CRM e PRM.',
  'exp.c2.b2': 'Participou ativamente dos rituais ágeis de scrum: planejamento, refinamento, review e retrospectivas.',
  'exp.c2.b3': 'Ensinou engenharia de automação a engenheiros juniores por meio de pair programming.',

  'exp.c3.role': 'Líder de QA de Software', 'exp.c3.meta': 'Payment Squad, Digital Asset Tribe · Istambul',
  'exp.c3.b1': 'Projetou casos de teste e reportou defeitos para o backend de API (microsserviços), web ("Online Self-Service") e mobile ("Vodafone Yanımda").',
  'exp.c3.b2': 'Entregou com sucesso os projetos "Vodafone Yanımda" e "Online Self-Service" dentro do Payment Systems Squad.',
  'exp.c3.b3': 'Ensinou disciplina de testes a engenheiros juniores por meio de pair testing.',

  'exp.c4.role': 'Engenheiro Sênior de Testes de Software', 'exp.c4.meta': 'Istambul',
  'exp.c4.b1': 'Criou casos de teste, executou testes e reportou defeitos do sistema Siebel CRM.',
  'exp.c4.b2': 'Elaborou casos de teste a partir da documentação técnica.',
  'exp.c4.b3': 'Participou regularmente de daily standups, planejamento de sprint, refinamento e retrospectivas.',

  'exp.c5.role': 'Engenheiro de Testes de Software', 'exp.c5.meta': 'Focus on Channel · Istambul',
  'exp.c5.b1': 'Criou casos de teste, executou testes e reportou defeitos para "Focus on Channel".',
  'exp.c5.b2': 'Contribuiu para a entrega bem-sucedida de novas funcionalidades junto à equipe de desenvolvimento.',

  'exp.c6.role': 'Engenheiro de Testes de Software', 'exp.c6.meta': 'Produtos de call center · Istambul',
  'exp.c6.b1': 'Criou casos de teste, executou testes e reportou defeitos de produtos de call center.',
  'exp.c6.b2': 'Documentou e reportou os resultados da execução dos testes.',

  'skills.title': 'Caixa de ferramentas',
  'skills.sub': 'As tags são agrupadas no estilo Cucumber/Gherkin — cada grupo é uma suíte de testes.',
  'skills.cat1': '@automacao-testes', 'skills.cat2': '@linguagens', 'skills.cat3': '@bancos-de-dados',
  'skills.cat4': '@devops-ci-cd', 'skills.cat5': '@gestao-qa-projeto', 'skills.cat6': '@protocolos',

  'education.title': 'Histórico acadêmico',
  'edu.d1.degree': 'Mestrado', 'edu.d1.field': 'Sistemas de Informação Gerencial',
  'edu.d2.degree': 'Bacharelado', 'edu.d2.field': 'Gestão de Negócios',
  'edu.d3.degree': 'Grau de Associado', 'edu.d3.field': 'Programação de Computadores',
  'edu.d4.degree': 'Diploma do Ensino Médio', 'edu.d4.field': 'Software de Computador',
  'city.istanbul': 'Istambul',

  'contact.title': 'Vamos para a próxima suíte de testes',
  'contact.sub': 'Entre em contato para uma nova vaga, um projeto ou apenas para conversar — costumo responder rápido.',
  'contact.emailLabel': 'E-mail', 'contact.phoneLabel': 'Telefone',
  'contact.locationLabel': 'Localização', 'contact.locationValue': 'Kağıthane, Istambul, Turquia',
  'contact.linkedinLabel': 'LinkedIn',
},

ar: {
  'nav.about': 'نبذة عني', 'nav.experience': 'الخبرة', 'nav.skills': 'المهارات',
  'nav.education': 'التعليم', 'nav.contact': 'تواصل', 'nav.status': 'متاح',

  'hero.eyebrow': '@software-test-engineer · إسطنبول، تركيا',
  'hero.role': 'مهندس أول لأتمتة الاختبارات',
  'hero.desc': 'منذ أكثر من 14 عامًا، أكتب سيناريوهات اختبار تثبت أن البرمجيات تعمل كما هو متوقع، وأبني أطر عمل للأتمتة، وأعلّم هذه المهنة لفرق العمل في التجارة الإلكترونية والاتصالات والتقنية المالية.',
  'hero.cta1': 'عرض الخبرة', 'hero.cta2': 'تواصل معي',
  'hero.stat1': 'سنوات الخبرة', 'hero.stat2': 'شركات / فرق', 'hero.stat3': 'أدوات وتقنيات', 'hero.stat4': 'اللغات المتاحة',

  'about.title': 'جعل الجودة قابلة للقياس',
  'about.text': 'مهندس اختبار برمجيات دقيق يتمتع بخبرة تفوق 14 عامًا في ضمان الجودة واختبار البرمجيات. متخصص في تخطيط الاختبارات وتصميم حالات الاختبار وتنفيذها في مجالات التجارة الإلكترونية والاتصالات والتقنية المالية. يتمحور عملي اليومي حول اكتشاف الأخطاء وتوثيقها، ومتابعتها حتى حلها، وضمان جودة المنتج. أتعاون بشكل وثيق مع فرق متعددة التخصصات لتقديم برمجيات عالية الجودة، وأوجّه المهندسين المبتدئين بشكل فردي لجعل أتمتة الاختبارات تخصصًا احترافيًا.',
  'about.langLabel': 'اللغات التي أتحدثها', 'about.linksLabel': 'روابط',
  'about.lang1': 'التركية', 'about.lang2': 'الإنجليزية', 'about.lang3': 'الهولندية',

  'experience.title': 'سجل تنفيذ الاختبارات',
  'experience.sub': 'من الأحدث إلى الأقدم، كل دور في مسيرتي المهنية يُقرأ كسجل اختبار.',

  'exp.c1.role': 'مهندس أول لأتمتة الاختبارات', 'exp.c1.meta': 'فريق تطبيق SoftPOS · إسطنبول',
  'exp.c1.b1': 'بنى أتمتة الاختبار لمشروع "SoftPOS" من الصفر وتولى صيانتها.',
  'exp.c1.b2': 'شغّل البنية التحتية للاختبار على بيئات Windows وMacOS وLinux وUbuntu.',
  'exp.c1.b3': 'علّم الأتمتة للمهندسين المبتدئين من خلال البرمجة الزوجية والتوجيه الفردي.',

  'exp.c2.role': 'مهندس أول لأتمتة اختبار البرمجيات', 'exp.c2.meta': 'فريق أتمتة اختبار الجوال والويب · إسطنبول',
  'exp.c2.b1': 'أكمل أتمتة الاختبار لمشاريع Vodafone التي تغطي التسويق الرقمي، والخدمة الذاتية عبر الإنترنت، وأنظمة CRM وPRM.',
  'exp.c2.b2': 'شارك بفعالية في طقوس Scrum الرشيقة: التخطيط، والتحسين، والمراجعة، والاستعراض الرجعي.',
  'exp.c2.b3': 'علّم هندسة الأتمتة للمهندسين المبتدئين من خلال البرمجة الزوجية.',

  'exp.c3.role': 'قائد ضمان جودة البرمجيات', 'exp.c3.meta': 'فريق الدفع، Digital Asset Tribe · إسطنبول',
  'exp.c3.b1': 'صمم حالات اختبار وأبلغ عن الأخطاء للواجهة الخلفية لواجهة برمجة التطبيقات (الخدمات المصغرة)، والويب ("Online Self-Service")، والجوال ("Vodafone Yanımda").',
  'exp.c3.b2': 'أنجز بنجاح مشروعي "Vodafone Yanımda" و"Online Self-Service" ضمن فريق أنظمة الدفع.',
  'exp.c3.b3': 'علّم انضباط الاختبار للمهندسين المبتدئين من خلال الاختبار الزوجي.',

  'exp.c4.role': 'مهندس أول اختبار برمجيات', 'exp.c4.meta': 'إسطنبول',
  'exp.c4.b1': 'أنشأ حالات اختبار، ونفّذ الاختبارات، وأبلغ عن الأخطاء لنظام Siebel CRM.',
  'exp.c4.b2': 'استخرج حالات الاختبار من الوثائق التقنية.',
  'exp.c4.b3': 'شارك بانتظام في الاجتماعات اليومية، وتخطيط السبرنت، والتحسين، والاستعراض الرجعي.',

  'exp.c5.role': 'مهندس اختبار برمجيات', 'exp.c5.meta': 'Focus on Channel · إسطنبول',
  'exp.c5.b1': 'أنشأ حالات اختبار، ونفّذ الاختبارات، وأبلغ عن الأخطاء لمشروع "Focus on Channel".',
  'exp.c5.b2': 'ساهم في النجاح في تسليم ميزات جديدة إلى جانب فريق التطوير.',

  'exp.c6.role': 'مهندس اختبار برمجيات', 'exp.c6.meta': 'منتجات مركز الاتصال · إسطنبول',
  'exp.c6.b1': 'أنشأ حالات اختبار، ونفّذ الاختبارات، وأبلغ عن الأخطاء لمنتجات مركز الاتصال.',
  'exp.c6.b2': 'وثّق وأبلغ عن نتائج تنفيذ الاختبارات.',

  'skills.title': 'صندوق الأدوات',
  'skills.sub': 'الوسوم مجمّعة على طريقة Cucumber/Gherkin — كل مجموعة هي مجموعة اختبار.',
  'skills.cat1': '@أتمتة-الاختبار', 'skills.cat2': '@اللغات', 'skills.cat3': '@قواعد-البيانات',
  'skills.cat4': '@devops-ci-cd', 'skills.cat5': '@إدارة-جودة-المشروع', 'skills.cat6': '@البروتوكولات',

  'education.title': 'المسيرة التعليمية',
  'edu.d1.degree': 'درجة الماجستير', 'edu.d1.field': 'نظم المعلومات الإدارية',
  'edu.d2.degree': 'درجة البكالوريوس', 'edu.d2.field': 'إدارة الأعمال',
  'edu.d3.degree': 'دبلوم عالٍ', 'edu.d3.field': 'برمجة الحاسوب',
  'edu.d4.degree': 'شهادة الثانوية العامة', 'edu.d4.field': 'برمجيات الحاسوب',
  'city.istanbul': 'إسطنبول',

  'contact.title': 'لننتقل إلى مجموعة الاختبار التالية',
  'contact.sub': 'تواصل معي بخصوص وظيفة جديدة، أو مشروع، أو حتى للدردشة — عادةً ما أرد بسرعة.',
  'contact.emailLabel': 'البريد الإلكتروني',
  'contact.linkedinLabel': 'LinkedIn',
},

};
