// LCT language switch: German is the source, English is laid over it in the browser.
// Text nodes and a few attributes are swapped via a dictionary keyed by the German text;
// a MutationObserver covers text that other scripts write later (Designstudio, map, device labels).
(() => {
  const root = document.documentElement;
  const KEY = 'lct.lang';

  const EN = {
    // Head
    'LCT | Social Media': 'LCT | Social Media',
    'LCT gestaltet Social-Media-Auftritte und Websites für Unternehmen. Entdecken Sie unsere Leistungen für Ihr nächstes Projekt.': 'LCT designs social media presences and websites for businesses. Discover our services for your next project.',
    'Team | Life Changing Thing': 'Team | Life Changing Thing',
    'Lernen Sie Sebastien Gratz kennen, Gründer von Life Changing Thing in Traunstein.': 'Meet Sebastien Gratz, founder of Life Changing Thing in Traunstein.',
    'Unsere Geschichte | Life Changing Thing': 'Our Story | Life Changing Thing',
    'Wie Life Changing Thing 2026 in Traunstein entstand und was das Studio antreibt.': 'How Life Changing Thing began in Traunstein in 2026 and what drives the studio.',
    'LCT auf Instagram – das Profil von LCT aus Traunstein.': 'LCT on Instagram: the profile of LCT from Traunstein.',
    'Impressum | LCT': 'Legal Notice | LCT',
    'Seite nicht gefunden | LCT': 'Page not found | LCT',
    'Diese Seite gibt es auf lct-groups.com nicht.': 'This page does not exist on lct-groups.com.',
    'Seite nicht gefunden': 'Page not found',
    'Diese Seite gibt es nicht oder nicht mehr. Vielleicht hilft Ihnen einer dieser Wege weiter:': 'This page does not exist or no longer exists. One of these links may help:',
    'LCT | Social-Media-Atelier in Traunstein': 'LCT | Social media atelier in Traunstein',
    'Impressum von LCT, Einzelunternehmen von Sebastien Gratz in Traunstein.': 'Legal notice of LCT, sole proprietorship of Sebastien Gratz in Traunstein.',
    'Datenschutzerklärung von LCT: welche Daten beim Besuch der Website und bei Anfragen verarbeitet werden.': 'Privacy policy of LCT: which data is processed when you visit the website or send an enquiry.',
    'Datenschutz | LCT': 'Privacy | LCT',

    // Boutique sections
    "CS-Violett": "CS Violet",
    "Content-Produktion": "Content production",
    "Personal Branding": "Personal branding",
    "Social Ads": "Social ads",
    "Kampagnen": "Campaigns",
    "Atelier für Social Media": "Atelier for social media",
    "Erstgespräche nach Vereinbarung": "First consultations by appointment",
    "Kollektion": "Collection",
    "Sie verkaufen Qualität.": "You sell quality.",
    "Ihr Auftritt auch.": "So should your presence.",
    "Ausgewählte Leistungen für Unternehmen, die nicht irgendwie posten wollen. Jede wird auf Ihre Marke zugeschnitten, keine kommt von der Stange.": "Selected services for businesses that refuse to just post something. Each one is tailored to your brand, none comes off the rack.",
    "Foto- und Reel-Shootings bei Ihnen vor Ort. Licht, Bildsprache und Schnitt aus einer Hand, damit Ihr Feed so aussieht, wie Sie arbeiten.": "Photo and reel shoots on location at your business. Lighting, imagery and editing from a single source, so your feed looks the way you work.",
    "Für Inhaber, die selbst das Gesicht ihrer Marke sind. Wir schärfen Ihre Positionierung und machen Sie sichtbar, ohne dass es gestellt wirkt.": "For owners who are the face of their brand. We sharpen your positioning and make you visible without it ever looking staged.",
    "Launch & Eröffnung": "Launch & opening",
    "Neueröffnung, neues Produkt, neuer Standort: Wir planen die Kampagne vom ersten Teaser bis zum großen Abend, Event-Content inklusive.": "New opening, new product, new location: we plan the campaign from the first teaser to the big night, event content included.",
    "Bezahlte Reichweite auf Instagram und Facebook, gezielt in Ihrer Region. Mit klaren Zielen, laufender Steuerung und einem Bericht, den man versteht.": "Paid reach on Instagram and Facebook, targeted at your region. With clear goals, ongoing management and a report that makes sense.",
    "Brand Kit": "Brand kit",
    "Logo-Varianten, Farben, Schriften und Vorlagen für Beiträge und Storys. So sieht jeder Post nach Ihnen aus, auch wenn Ihr Team ihn erstellt.": "Logo variants, colours, typefaces and templates for posts and stories. Every post looks like you, even when your team creates it.",
    "Monatliche Betreuung": "Monthly management",
    "Planung, Produktion, Veröffentlichung und Community: Wir führen Ihren Kanal Monat für Monat. Sie erhalten jeden Monat einen klaren Bericht.": "Planning, production, publishing and community: we run your channel month after month. You receive a clear report every month.",
    "Ideal für": "Ideal for",
    "Gastronomie, Handel, Manufakturen": "Restaurants, retail, craft businesses",
    "Gründer, Beraterinnen, Expertinnen": "Founders, consultants, experts",
    "Eröffnungen, Produktstarts, Jubiläen": "Openings, product launches, anniversaries",
    "Terminbuchungen, Anfragen, Bewerbungen": "Bookings, enquiries, job applications",
    "Marken im Aufbau, Teams mit eigenem Content": "Growing brands, teams creating their own content",
    "Unternehmen ohne Zeit für Social Media": "Businesses without time for social media",
    "Mandate ansehen": "View mandates",
    "Mandate": "Mandates",
    "Drei Wege zu": "Three paths to",
    "Ihrem Auftritt.": "your presence.",
    "Jedes Mandat beginnt mit einem persönlichen Gespräch. Den Umfang legen wir gemeinsam fest, die Investition richtet sich danach.": "Every mandate begins with a personal conversation. We define the scope together, and the investment follows from it.",
    "Der starke Start": "The strong start",
    "Der vollständige Auftritt": "The complete presence",
    "Für Marken ohne Kompromisse": "For brands without compromise",
    "Empfehlung": "Recommended",
    "Neugestaltung von Profil und Bildsprache": "Redesign of profile and imagery",
    "Content-Plan für die ersten vier Wochen": "Content plan for the first four weeks",
    "Vorlagen für Beiträge und Storys": "Templates for posts and stories",
    "Alles aus Essential": "Everything in Essential",
    "Alles aus Signature": "Everything in Signature",
    "Content-Produktion bei Ihnen vor Ort": "Content production on location",
    "Website oder Landingpage im selben Stil": "Website or landing page in the same style",
    "Monatliche Betreuung Ihres Kanals": "Monthly management of your channel",
    "Social Ads mit laufender Steuerung": "Social ads with ongoing management",
    "Launch- und Eventkampagnen": "Launch and event campaigns",
    "Vorrang bei Terminen und Produktionen": "Priority for appointments and productions",
    "Essential anfragen": "Enquire about Essential",
    "Signature anfragen": "Enquire about Signature",
    "Couture anfragen": "Enquire about Couture",
    "Investition auf Anfrage, individuell nach Umfang.": "Investment on request, tailored to scope.",
    "Erstgespräch": "First consultation",
    "Bevor etwas entsteht,": "Before anything is created,",
    "hören wir zu.": "we listen.",
    "Im ersten Gespräch klären wir, wo Ihre Marke heute steht, wen Sie erreichen möchten und was Ihr Auftritt dafür braucht.": "In our first conversation we clarify where your brand stands today, who you want to reach and what your presence needs to get there.",
    "Erstgespräch anfragen": "Request a consultation",
    "Oder direkt anrufen": "Or call directly",
    // Disciplines, subscription, rewrites
    "Zwei Disziplinen.": "Two disciplines.",
    "Fünf Disziplinen.": "Five disciplines.",
    "Social Media, Webdesign, Foto und Video, Print und Strategie aus einem Atelier. Wählen Sie eine Disziplin oder verbinden Sie mehrere zu einem Auftritt, der überall gleich hochwertig wirkt.": "Social media, web design, photo and video, print and strategy from one atelier. Choose one discipline or combine several into a presence that feels equally refined everywhere.",
    "Foto & Video": "Photo & Video",
    "Shootings, Reels und Filme bei Ihnen vor Ort. Wir halten fest, wie Sie arbeiten, und liefern Material, das überall trägt: im Feed, auf der Website und auf der Leinwand.": "Shoots, reels and films on site. We capture how you work and deliver material that carries everywhere: in the feed, on the website and on the big screen.",
    "Foto- und Reel-Shootings vor Ort": "On-site photo and reel shoots",
    "Imagefilm und Teaser": "Brand film and teaser",
    "Begleitung von Events und Eröffnungen": "Coverage of events and openings",
    "Foto & Video anfragen": "Enquire about photo & video",
    "Print": "Print",
    "Was man in die Hand nimmt, muss genauso überzeugen wie der Bildschirm. Wir gestalten Drucksachen in Ihrer Handschrift und liefern druckfertige Daten.": "What people hold in their hands must convince as much as the screen. We design print matter in your signature style and deliver print-ready files.",
    "Flyer und Plakate": "Flyers and posters",
    "Rollups und Banner": "Roll-ups and banners",
    "Visitenkarten und Geschäftsausstattung": "Business cards and stationery",
    "Print anfragen": "Enquire about print",
    "Strategie & Workshops": "Strategy & Workshops",
    "Bevor gestaltet wird, steht die Richtung. Gemeinsam klären wir, wofür Ihre Marke steht, wen Sie erreichen wollen und wie Ihr Team den Auftritt selbst weiterführt.": "Direction comes before design. Together we define what your brand stands for, whom you want to reach and how your team can carry the presence forward.",
    "Marken- und Social-Media-Strategie": "Brand and social media strategy",
    "Workshops für Inhaber und Teams": "Workshops for owners and teams",
    "Schulungen für den eigenen Content": "Training for your own content",
    "Workshop anfragen": "Enquire about a workshop",
    "Eine Handschrift.": "One signature.",
    "Social Media und Webdesign aus einem Atelier. Wählen Sie eine Disziplin oder verbinden Sie beide zu einem Auftritt, der überall gleich hochwertig wirkt.": "Social media and web design from one atelier. Choose one discipline or combine both into a presence that feels equally refined everywhere.",
    "Das Ensemble": "The ensemble",
    "Ein Feed, der so hochwertig wirkt wie Ihr Angebot. Wir entwickeln Bildsprache, Themen und Formate, die Ihre Marke unverwechselbar machen und die richtigen Kunden anziehen.": "A feed as refined as what you offer. We develop imagery, topics and formats that make your brand unmistakable and attract the right customers.",
    "Positionierung, Profil und Bildsprache": "Positioning, profile and imagery",
    "Redaktionsplan und Content-Formate": "Editorial plan and content formats",
    "Produktion von Beiträgen, Storys und Reels": "Production of posts, stories and reels",
    "Als Projekt oder im Abonnement": "As a project or by subscription",
    "Social Media anfragen": "Enquire about social media",
    "Ihre Website ist Ihr Flagship-Store im Netz. Wir gestalten sie so, dass Besucher in Sekunden verstehen, warum sie bei Ihnen richtig sind, und direkt anfragen.": "Your website is your flagship store online. We design it so visitors understand within seconds why they have come to the right place, and get in touch.",
    "Konzept, Struktur und Texte": "Concept, structure and copy",
    "Design und Umsetzung nach Maß": "Bespoke design and build",
    "Unternehmenswebsites und Landingpages": "Company websites and landing pages",
    "Webdesign anfragen": "Enquire about web design",
    "Ein Feed mit Haltung": "A feed with character",
    "Der erste Blick auf Ihr Profil entscheidet, ob jemand bleibt. Deshalb beginnen wir nicht mit Beiträgen, sondern mit der Frage, wofür Ihre Marke stehen soll.": "The first look at your profile decides whether someone stays. That is why we do not start with posts, but with the question of what your brand should stand for.",
    "Profilbild, Biografie und Bildsprache verdichten Ihr Angebot auf einen Blick.": "Profile picture, bio and imagery distil your offer into a single glance.",
    "Aus den Fragen Ihrer Kunden entstehen Themen, die Vertrauen aufbauen und Anfragen auslösen.": "Your customers’ questions become topics that build trust and spark enquiries.",
    "Beiträge, Storys und Reels in einer Handschrift, die man sofort wiedererkennt.": "Posts, stories and reels in a signature style that is instantly recognisable.",
    "Ein Flagship im Netz": "A flagship online",
    "Besucher entscheiden in Sekunden. Wir richten Aufbau, Sprache und Gestaltung darauf aus, dass aus einem Besuch eine Anfrage wird.": "Visitors decide in seconds. We shape structure, language and design so that a visit becomes an enquiry.",
    "Architektur": "Architecture",
    "Leistungen, Inhalte und Kontaktwege folgen den Fragen Ihrer Besucher.": "Services, content and contact options follow your visitors’ questions.",
    "Typografie, Farben und Raum geben Ihrem Unternehmen eine Präsenz, die im Gedächtnis bleibt.": "Typography, colour and space give your business a presence that stays in the mind.",
    "Schnell, sauber und auf jedem Bildschirm makellos, vom Smartphone bis zum Desktop.": "Fast, clean and flawless on every screen, from smartphone to desktop.",
    "Vom ersten Blick bis zur Anfrage": "From first glance to enquiry",
    "Ein Beitrag weckt Begehren, die Website verwandelt es in eine Anfrage. Aus einer Hand gestaltet, greift beides nahtlos ineinander.": "A post sparks desire, the website turns it into an enquiry. Designed by one hand, both fit together seamlessly.",
    "Eine Handschrift": "One signature",
    "Profil und Website teilen Farben, Typografie und Bildsprache.": "Profile and website share colours, typography and imagery.",
    "Durchdachte Wege": "Considered paths",
    "Jeder Beitrag führt zu der Seite, die das gezeigte Angebot erklärt.": "Every post leads to the page that explains the offer it shows.",
    "Kurze Distanz": "Short distance",
    "Von der Leistung bis zur Kontaktaufnahme sind es nur wenige Schritte.": "From service to contact takes only a few steps.",
    "Das Ensemble anfragen": "Enquire about the ensemble",
    "Ihr Auftritt im": "Your presence by",
    "Abonnement.": "subscription.",
    "Ein Mandat ist eine Partnerschaft auf Dauer. Monat für Monat planen, produzieren und betreuen wir Ihren Auftritt, während Sie sich auf Ihr Geschäft konzentrieren. Sie haben einen festen Ansprechpartner und jeden Monat einen klaren Bericht.": "A mandate is a lasting partnership. Month after month we plan, produce and manage your presence while you focus on your business. You have one dedicated contact and a clear report every month.",
    "Monatliches Abonnement": "Monthly subscription",
    "Präsenz mit Handschrift": "Presence with a signature",
    "Strategie und Redaktionsplan für jeden Monat": "Strategy and editorial plan every month",
    "Gestaltung von Beiträgen und Storys": "Design of posts and stories",
    "Veröffentlichung und Pflege Ihres Kanals": "Publishing and care of your channel",
    "Monatlicher Bericht mit Empfehlungen": "Monthly report with recommendations",
    "Regelmäßige Content-Produktion bei Ihnen vor Ort": "Regular content production on location",
    "Reels mit professionellem Schnitt": "Reels with professional editing",
    "Community-Management für Kommentare und Nachrichten": "Community management for comments and messages",
    "Monatliche Investition auf Anfrage, individuell nach Umfang.": "Monthly investment on request, tailored to scope.",
    "Einzelprojekt": "Single project",
    "Lieber ein abgeschlossenes Projekt?": "Prefer a one-off project?",
    "Brand Kit, Shooting oder Kampagne erhalten Sie auch ohne Abonnement, zum Festpreis nach Angebot.": "Brand kit, shoot or campaign are also available without a subscription, at a fixed price based on a quote.",
    "Das Gespräch": "The conversation",
    "Wir hören zu: wen Sie erreichen möchten, wofür Ihre Marke steht und woran wir den Erfolg messen.": "We listen: who you want to reach, what your brand stands for and how we will measure success.",
    "Der Entwurf": "The draft",
    "Sie sehen Konzept und Gestaltung, bevor etwas veröffentlicht wird. Jedes Detail stimmen wir gemeinsam ab.": "You see concept and design before anything is published. We refine every detail together.",
    "Die Umsetzung": "The execution",
    "Wir produzieren, veröffentlichen und begleiten Ihren Auftritt, auf Wunsch Monat für Monat im Abonnement.": "We produce, publish and look after your presence, month after month by subscription if you wish.",
    "Erzählen Sie uns, was Sie vorhaben. Sie erhalten eine persönliche Antwort von Sebastien Gratz, keine Standardmail.": "Tell us what you have in mind. You will receive a personal reply from Sebastien Gratz, not a standard email.",
    "Life Changing Thing ist das Atelier von Sebastien Gratz für Social Media und Webdesign in Traunstein.": "Life Changing Thing is Sebastien Gratz’s atelier for social media and web design in Traunstein.",
    "2026 habe ich Life Changing Thing mit einem Anspruch gegründet: Unternehmen so zu zeigen, wie sie wirklich sind, nur sichtbarer. Ich gestalte Auftritte, die potenziellen Kunden sofort zeigen, was Sie auszeichnet und warum sich eine Anfrage lohnt.": "In 2026 I founded Life Changing Thing with one ambition: to show businesses as they truly are, only more visible. I design presences that show potential customers at once what sets you apart and why getting in touch is worth it.",
    "Persönlich und ohne Umwege. Im Gespräch klären wir, welche Leistungen im Mittelpunkt stehen und wen Sie erreichen möchten. Daraus entstehen Beiträge, die Einblick in Ihre Arbeit geben, und eine Website, die Ihr Angebot klar präsentiert und den Weg zur Anfrage kurz hält. Sie sprechen dabei immer direkt mit mir.": "Personal and direct. In conversation we clarify which services take centre stage and who you want to reach. From that come posts that offer a look into your work, and a website that presents your offer clearly and keeps the path to an enquiry short. You always speak directly with me.",
    "Ein Gespräch mit mir vereinbaren": "Arrange a conversation with me",
    "Porträt von Sebastien Gratz": "Portrait of Sebastien Gratz",
    "2026 gründete Sebastien Gratz das Atelier in Traunstein, mit dem Ziel, Unternehmen zu neuen Kunden zu verhelfen. Der Name ist Programm: LCT steht für Life Changing Thing.": "In 2026 Sebastien Gratz founded the atelier in Traunstein, with the aim of helping businesses win new customers. The name says it all: LCT stands for Life Changing Thing.",
    "Für LCT gehören Social Media und Webdesign zusammen. Ein Beitrag öffnet die Tür zu Ihrem Betrieb, die Website lädt zum Bleiben ein und macht aus Interesse ein persönliches Gespräch.": "For LCT, social media and web design belong together. A post opens the door to your business, the website invites visitors to stay and turns interest into a personal conversation.",
    // Header, footer, shared
    'Zum Inhalt': 'Skip to content',
    'Life Changing Thing – Firmengeschichte': 'Life Changing Thing: our story',
    'Life Changing Thing – Startseite': 'Life Changing Thing: home',
    'LCT – Startseite': 'LCT: home',
    'LCT – nach oben': 'LCT: back to top',
    'Hauptnavigation': 'Main navigation',
    'Leistungen': 'Services',
    'Ablauf': 'Process',
    'Projekt': 'Project',
    'Rechtliches': 'Legal',
    'Impressum': 'Legal Notice',
    'Datenschutz': 'Privacy',
    'Zur Startseite': 'Back to home',

    // Hero
    'Webdesign': 'Web Design',
    'Für Marken mit Anspruch. Wir gestalten Auftritte, die man nicht übersieht: im Feed, in Storys und in Reels.': 'For brands with ambition. We design presences that cannot be overlooked: in the feed, in stories and in reels.',
    'Projekt anfragen': 'Start a project',
    'Leistungen entdecken': 'Explore services',
    'Seit 2026 · Traunstein': 'Since 2026 · Traunstein',
    'LCT Designstudio': 'LCT Design Studio',
    'Ihr Look für LCT': 'Your look for LCT',
    'Wählen Sie Ihren Stil. Die Website übernimmt Ihre Auswahl direkt in diesem Tab.': 'Choose your style. The website applies your choice right away in this tab.',
    'Unsere Geschichte lesen': 'Read our story',
    'Im Display weiterlesen · scrollen': 'Keep reading on the display · scroll',
    'Zum Entsperren tippen': 'Tap to unlock',
    'Gerät wählen': 'Choose device',
    'Designstudio · MacBook öffnen': 'Design Studio · open MacBook',
    'MacBook schließen': 'Close MacBook',
    'Designstudio · iPad entsperren': 'Design Studio · unlock iPad',
    'iPad sperren': 'Lock iPad',
    'Designstudio · iPhone entsperren': 'Design Studio · unlock iPhone',
    'iPhone sperren': 'Lock iPhone',
    'LCT · Team': 'LCT · Team',
    'Landingpages': 'Landing pages',
    'Markenauftritt': 'Brand identity',

    // Designstudio controls
    'Bewegung': 'Motion',
    'An': 'On',
    'Aus': 'Off',
    'Akzentfarbe': 'Accent colour',
    'LCT-Gold': 'LCT Gold',
    'Violett': 'Violet',
    'Saphir': 'Sapphire',
    'EB-Montrealblau': 'EB Montreal Blue',
    'Schriftbild': 'Typeface',
    'Klassische Serif': 'Classic serif',
    'Form': 'Shape',
    'Rund': 'Round',
    'Abgerundet': 'Rounded',
    'Eckig': 'Square',
    'Interaktive Flächen': 'Interactive surfaces',
    'Feine Kontur': 'Fine outline',
    'Innenrahmen': 'Inner frame',
    'Eigene Farbe': 'Custom colour',
    'Eigene Farbe auswählen': 'Pick a custom colour',
    'Eigene Farbe als Hex-Code': 'Custom colour as hex code',
    'Zurücksetzen': 'Reset',

    // Services
    '01': '01',
    'Ihr Auftritt im Feed': 'Your presence in the feed',
    'und': 'and',
    'im Web.': 'on the web.',
    'Ob Sie mit einem Kanal starten oder beide verbinden möchten – wir planen Ihren digitalen Auftritt passend zu Ihrem Angebot.': 'Whether you start with one channel or want to connect both, we plan your digital presence around what you offer.',
    'Leistungen auswählen': 'Choose a service',
    'Übersicht': 'Overview',
    'Kombinierter Auftritt': 'Combined presence',
    'Zeigen Sie, was Ihr Unternehmen auszeichnet. Wir entwickeln Themen und Formate, die zu Ihrer Marke passen.': 'Show what sets your business apart. We develop topics and formats that fit your brand.',
    'Profilgestaltung und visueller Stil': 'Profile design and visual style',
    'Themenplanung und Content-Formate': 'Topic planning and content formats',
    'Design für Beiträge, Storys und Reels': 'Design for posts, stories and reels',
    'Social-Media-Projekt planen': 'Plan a social media project',
    'Geben Sie Ihrem Angebot eine eigene Adresse im Web. Wir gestalten eine Seite, auf der Besucher schnell finden, was sie suchen.': 'Give your offer its own address on the web. We design a site where visitors quickly find what they are looking for.',
    'Struktur, Gestaltung und Umsetzung': 'Structure, design and build',
    'Landingpages und Unternehmenswebsites': 'Landing pages and company websites',
    'Optimiert für Smartphone und Desktop': 'Optimised for smartphone and desktop',
    'Webdesign-Projekt planen': 'Plan a web design project',
    'Ein Stil für Ihren Feed': 'One style for your feed',
    'Was sollen Menschen über Ihr Unternehmen erfahren, wenn sie Ihr Profil zum ersten Mal sehen? Diese Frage gibt Ihren Beiträgen eine Richtung.': 'What should people learn about your business when they see your profile for the first time? That question gives your posts a direction.',
    'Profil': 'Profile',
    'Profilbild, Beschreibung und Bildsprache bringen Ihr Angebot auf den Punkt.': 'Profile picture, bio and imagery get your offer across at a glance.',
    'Themen': 'Topics',
    'Aus dem, was Ihre Kunden fragen, entstehen Ideen für Beiträge und kurze Videos.': 'What your customers ask turns into ideas for posts and short videos.',
    'Formate': 'Formats',
    'Feed-Beiträge, Storys und Reels bekommen einen wiedererkennbaren Stil.': 'Feed posts, stories and reels get a recognisable style.',
    'Eine Website für Ihr Angebot': 'A website for your offer',
    'Wer Ihre Seite besucht, soll schnell verstehen, was Sie anbieten und wie Sie erreichbar sind. Danach richten wir Aufbau und Gestaltung aus.': 'Visitors should quickly understand what you offer and how to reach you. Structure and design follow from that.',
    'Seitenaufbau': 'Page structure',
    'Wir ordnen Leistungen, Inhalte und Kontaktwege nach den Fragen Ihrer Besucher.': 'We arrange services, content and contact options around your visitors’ questions.',
    'Gestaltung': 'Design',
    'Farben, Schriften und Abstände geben Ihrem Unternehmen einen eigenen Auftritt.': 'Colours, typefaces and spacing give your business a presence of its own.',
    'Umsetzung': 'Build',
    'Navigation und Seiteninhalte passen sich an Smartphone und Desktop an.': 'Navigation and content adapt to smartphone and desktop.',
    'Vom Beitrag zur Website': 'From post to website',
    'Ein Beitrag weckt Interesse. Auf Ihrer Website finden Besucher die passende Leistung und können direkt bei Ihnen anfragen.': 'A post sparks interest. On your website, visitors find the right service and can contact you directly.',
    'Gemeinsames Projekt planen': 'Plan a combined project',
    'Gemeinsamer Stil': 'Shared style',
    'Profil und Website greifen dieselben Farben, Schriften und Bildmotive auf.': 'Profile and website share the same colours, typefaces and imagery.',
    'Passende Inhalte': 'Matching content',
    'Ein Social-Media-Beitrag führt zu der Seite, die das gezeigte Angebot erklärt.': 'A social media post leads to the page that explains the offer it shows.',
    'Kurzer Kontaktweg': 'A short path to contact',
    'Von der Leistungsseite gelangen Interessierte direkt zu Ihren Kontaktdaten.': 'From the service page, prospects get straight to your contact details.',

    // Manifest
    'Haltung': 'Philosophy',
    'Ein starker Auftritt ist kein Zufall. Er ist eine': 'A strong presence is no accident. It is a',
    'Entscheidung.': 'decision.',
    'Sebastien Gratz · Gründer': 'Sebastien Gratz · Founder',

    // Process
    'Sequenz abspielen': 'Play sequence',
    'Ansehen auf': 'View on',
    'Ton an': 'Sound on',
    'Ton aus': 'Sound off',
    'Schließen': 'Close',
    'Zum Vergrößern klicken': 'Click to enlarge',
    'Sequenz fortsetzen': 'Resume sequence',
    'Sequenz pausieren': 'Pause sequence',
    'Ziele klären': 'Define goals',
    'Wir besprechen, wen Sie erreichen möchten und was Ihr neuer Auftritt leisten soll.': 'We discuss who you want to reach and what your new presence should achieve.',
    'Gestaltung abstimmen': 'Refine the design',
    'Sie sehen einen ersten Entwurf für Aufbau und Gestaltung. Gemeinsam stimmen wir die Details ab.': 'You see a first draft of structure and design. Together we fine-tune the details.',
    'Auftritt umsetzen': 'Launch your presence',
    'Wir setzen die vereinbarten Inhalte oder Seiten um und bereiten sie für die Veröffentlichung vor.': 'We build the agreed content or pages and prepare them for publication.',

    // Contact
    'Was haben': 'What are',
    'Sie': 'you',
    'vor?': 'planning?',
    'Erzählen Sie uns von Ihrem Vorhaben. Gemeinsam besprechen wir, wie wir Sie dabei unterstützen können.': 'Tell us about your plans. Together we will discuss how we can support you.',
    'Leistung': 'Service',
    'Social Media und Webdesign': 'Social Media and Web Design',
    'Noch offen': 'Not decided yet',
    'Ihr Vorhaben': 'Your project',
    'Zum Beispiel: Ich möchte mit meinem Unternehmen auf Instagram sichtbarer werden.': 'For example: I would like my business to be more visible on Instagram.',
    'E-Mail vorbereiten': 'Prepare email',
    'Öffnet einen Entwurf in Ihrem E-Mail-Programm.': 'Opens a draft in your email app.',
    'Beschreiben Sie bitte kurz Ihr Vorhaben.': 'Please briefly describe your project.',

    // Location
    'Standort': 'Location',
    'LCT in Traunstein': 'LCT in Traunstein',
    '2D-Karte laden': 'Load 2D map',
    '2D-Karte schließen': 'Close 2D map',
    'In OpenStreetMap öffnen': 'Open in OpenStreetMap',
    'Räumlicher Standortplan von LCT in Traunstein': '3D location plan of LCT in Traunstein',
    '3D-Standortplan': '3D location plan',
    'LCT – Standortadresse anzeigen': 'LCT: show address',
    '© OpenStreetMap-Mitwirkende': '© OpenStreetMap contributors',
    '3D-Karte steuern': 'Control 3D map',
    'Nach links drehen': 'Rotate left',
    'Nach rechts drehen': 'Rotate right',
    'Verkleinern': 'Zoom out',
    'Vergrößern': 'Zoom in',
    'Zum Drehen ziehen oder die Pfeiltasten nutzen. Mit + und − zoomen. Dächer und Höhen nach amtlichem 3D-Modell. Fenster sind schematisch.': 'Drag or use the arrow keys to rotate. Zoom with + and −. Roofs and heights follow the official 3D model. Windows are schematic.',
    'Gebäudemodell der Bayerischen Vermessungsverwaltung': 'Building model by the Bavarian Surveying Administration',
    '), für LCT zugeschnitten und gestaltet.': '), cropped and styled for LCT.',
    'Mit „2D-Karte laden“ willigen Sie ein, dass Ihr Browser die Karte von OpenStreetMap abruft. Dabei erhält der Kartendienst unter anderem Ihre IP-Adresse.': 'By clicking “Load 2D map” you agree that your browser fetches the map from OpenStreetMap. The map service receives, among other things, your IP address.',
    'Details zum Datenschutz': 'Privacy details',
    'Interaktive Karte des LCT-Standorts in Traunstein': 'Interactive map of the LCT location in Traunstein',
    'Deutschland': 'Germany',

    // Team
    'Das Studio · Traunstein': 'The studio · Traunstein',
    'Hinter': 'Behind',
    'der Marke': 'the brand',
    'Life Changing Thing ist das Studio von Sebastien Gratz für Social Media und Webdesign.': 'Life Changing Thing is Sebastien Gratz’s studio for social media and web design.',
    'Den Gründer kennenlernen': 'Meet the founder',
    'Gründer und Inhaber': 'Founder and owner',
    '2026 habe ich Life Changing Thing in Traunstein gegründet, um Unternehmen bei der Kundengewinnung zu unterstützen. Ich gestalte Ihren digitalen Auftritt so, dass potenzielle Kunden erkennen, was Ihr Unternehmen auszeichnet und warum sich eine Anfrage lohnt.': 'In 2026 I founded Life Changing Thing in Traunstein to help businesses win new customers. I design your digital presence so that potential customers see what sets your business apart and why it is worth getting in touch.',
    'Wie ich arbeite': 'How I work',
    'Im persönlichen Gespräch klären wir, welche Leistungen Sie in den Mittelpunkt stellen und wen Sie erreichen möchten. Daraus entwickle ich Social-Media-Beiträge, die Einblick in Ihre Arbeit geben, und eine Website, die Ihr Angebot verständlich präsentiert und den Weg zur Anfrage kurz hält.': 'In a personal conversation we clarify which services you want to put centre stage and who you want to reach. From that I develop social media posts that offer a look into your work, and a website that presents your offer clearly and keeps the path to an enquiry short.',
    'Ein Projekt mit mir besprechen': 'Discuss a project with me',

    // Story
    'Traunstein · Seit 2026': 'Traunstein · Since 2026',
    'Unsere': 'Our',
    'Geschichte': 'Story',
    'Wie können Unternehmen auch online zeigen, was ihre Arbeit besonders macht? Mit dieser Frage begann Life Changing Thing.': 'How can businesses show online what makes their work special? Life Changing Thing began with that question.',
    'Die Idee hinter LCT': 'The idea behind LCT',
    '2026 gründete Sebastien Gratz das Studio in Traunstein. Sein Ziel war es, Unternehmen dabei zu helfen, neue Kunden zu gewinnen. Der Name LCT steht für Life Changing Thing.': 'In 2026 Sebastien Gratz founded the studio in Traunstein. His aim was to help businesses win new customers. The name LCT stands for Life Changing Thing.',
    'Vom ersten Kontakt zur Anfrage': 'From first contact to enquiry',
    'Social Media und Webdesign gehören für LCT zusammen. Ein Beitrag gibt einen ersten Einblick in einen Betrieb. Auf der Website können Interessierte das Angebot kennenlernen und persönlich Kontakt aufnehmen.': 'For LCT, social media and web design belong together. A post gives a first look into a business. On the website, prospects can get to know the offer and get in touch personally.',
    'Sebastien Gratz kennenlernen': 'Meet Sebastien Gratz',
    'Ein Fokus.': 'One focus.',
    'Wir konzentrieren uns auf eine Sache: Social Media. Von der Positionierung bis zum fertigen Reel entsteht alles in einem Atelier, damit Ihr Auftritt überall gleich hochwertig wirkt.': 'We focus on one thing: social media. From positioning to the finished reel, everything comes from one atelier, so your presence feels equally refined everywhere.',
    'Community': 'Community',
    'Frohe Weihnachten': 'Merry Christmas',
    'Weihnachten': 'Christmas',
    'Weihnachten und Schnee': 'Christmas and snow',
    'Schnee': 'Snow',
    'Festlich': 'Festive',
    'Ohne Schneefall': 'Without snowfall',
    'Was bietet LCT an?': 'What does LCT offer?',
    'Social Media aus einer Hand: Positionierung, Content-Produktion, Storys und Reels sowie Social Ads.': 'Social media from a single source: positioning, content production, stories and reels as well as social ads.',
    'Fünf Disziplinen aus einer Hand: Social Media, Webdesign, Foto & Video, Print sowie Strategie & Workshops.': 'Five disciplines from a single source: social media, web design, photo & video, print, and strategy & workshops.',
    'Leistungen ansehen': 'View services',
    'Wie läuft ein Projekt ab?': 'How does a project work?',
    'In drei Schritten: Wir hören zu, Sie sehen einen Entwurf, dann setzen wir um. Auf Wunsch begleiten wir Sie danach Monat für Monat.': 'In three steps: we listen, you see a draft, then we deliver. If you wish, we stay at your side month after month.',
    'Zum Ablauf': 'See the process',
    'Was kostet das?': 'What does it cost?',
    'Jedes Angebot wird auf Ihr Vorhaben zugeschnitten. Die Preise nennen wir nach einem ersten Gespräch.': 'Every offer is tailored to your project. We quote prices after a first conversation.',
    'Gespräch anfragen': 'Request a conversation',
    'Projekt oder Abonnement?': 'Project or subscription?',
    'Beides ist möglich: als abgeschlossenes Projekt oder im Abonnement mit laufender Betreuung.': 'Both are possible: as a self-contained project or as a subscription with ongoing support.',
    'Wo sitzt LCT?': 'Where is LCT based?',
    'Das Atelier ist in Traunstein im Chiemgau. Erstgespräche gibt es nach Vereinbarung.': 'The atelier is in Traunstein in the Chiemgau. First meetings by appointment.',
    'LCT schreibt': 'LCT is typing',
    'LCT Hilfe': 'LCT Help',
    'Antwortet sofort': 'Replies instantly',
    'Hilfe schließen': 'Close help',
    'Hilfe öffnen': 'Open help',
    'Hilfe': 'Help',
    'Willkommen bei LCT. Wobei dürfen wir Ihnen helfen?': 'Welcome to LCT. How may we help you?',
    'Beiträge': 'Posts',
    'Gefolgt': 'Following',
    'Follower': 'Followers',
    'Live von Instagram': 'Live from Instagram',
    'Stand': 'As of',
    'Instagram-Profil @thereal_lct öffnen': 'Open Instagram profile @thereal_lct',
    'Kanäle': 'Channels',
    'Wo Sie uns': 'Where to',
    'finden.': 'find us.',
    'Profil öffnen': 'Open profile',
    'Bald auf TikTok': 'Coming soon to TikTok',
    'Social Media & Webdesign': 'Social Media & Web Design',
    'Social Media · Instagram': 'Social media · Instagram',
    'Hier zeigen wir, woran wir arbeiten: Einblicke ins Atelier, neue Projekte und Ideen für Ihren Auftritt. Folgen Sie uns und sehen Sie als Erste, was als Nächstes entsteht.': 'This is where we show what we are working on: glimpses into the atelier, new projects and ideas for your presence. Follow us and be the first to see what comes next.',
    '@thereal_lct folgen': 'Follow @thereal_lct',
    'Folgen': 'Follow',
    'Atelier': 'Atelier',
    'Projekte': 'Projects',
    'Ideen': 'Ideas',
    'Region': 'Region',
    'Marke': 'Brand',
    'Storys': 'Stories',
    'Einblicke': 'Insights',
    'Handschrift': 'Signature',
    'Im Feed': 'In the feed',
    'Was Sie': 'What to',
    'erwartet.': 'expect.',
    'Kein Rauschen, sondern Beiträge mit Haltung. Jeder zeigt, wie aus einer Idee ein Auftritt wird, der Menschen erreicht.': 'No noise, but posts with character. Each one shows how an idea becomes a presence that reaches people.',
    'Ein Blick hinter die Kulissen: wie Konzepte, Shootings und Reels im Atelier entstehen.': 'A look behind the scenes: how concepts, shoots and reels come to life in the atelier.',
    'Ausgewählte Arbeiten, vom ersten Entwurf bis zum fertigen Auftritt.': 'Selected work, from the first draft to the finished presence.',
    'Impulse': 'Impulses',
    'Kurze Ideen, mit denen Ihr Unternehmen auf Social Media und im Netz stärker wirkt.': 'Short ideas that make your business more compelling on social media and online.',
    'Ihr Auftritt': 'Your presence',
    'Ihr Feed könnte': 'Your feed could',
    'der nächste sein.': 'be next.',
    'Wir gestalten Profile, die so hochwertig wirken wie Ihr Angebot, und die die richtigen Menschen anziehen.': 'We design profiles that feel as refined as your offer and attract the right people.',
    'LCT auf Instagram: Einblicke ins Atelier, Projekte und Ideen für Ihren Auftritt.': 'LCT on Instagram: glimpses into the atelier, projects and ideas for your presence.',
    'Noch nicht. Aber bald.': 'Not yet. But soon.',
    'Persönlich': 'Personal',
    'Aus einer Hand': 'All from one source',
    'Das Atelier · Traunstein': 'The atelier · Traunstein',
    'Hinter Life Changing Thing steht kein anonymes Büro, sondern ein Mensch, der zuhört, Verbindungen schafft und Lösungen findet: Sebastien Gratz.': 'Behind Life Changing Thing there is no anonymous office, but a person who listens, creates connections and finds solutions: Sebastien Gratz.',
    '„Die richtige Verbindung kann ein Leben verändern.“': '“The right connection can change a life.”',
    'Ich habe Life Changing Thing gegründet, weil ich überzeugt bin, dass eine einzige gute Verbindung alles verändern kann. Zwischen einem Unternehmen und seinen Kunden. Zwischen einer Idee und den Menschen, die sie groß machen.': 'I founded Life Changing Thing because I am convinced that a single good connection can change everything. Between a business and its customers. Between an idea and the people who make it grow.',
    'Woher ich komme': 'Where I come from',
    'Ich bin im Chiemgau zu Hause. Ich kenne die Betriebe, die Läden und die Menschen, die diese Region prägen, und weiß, mit wie viel Hingabe hier gearbeitet wird. Für diese Menschen da zu sein, ist mir eine Herzensangelegenheit. Die schönste Bestätigung meiner Arbeit ist das Wissen, dass jemand aus der Region dank ihr ein Stück weiterkommt.': 'The Chiemgau is my home. I know the businesses, the shops and the people who shape this region, and I know the dedication with which they work. Being there for these people is close to my heart. The finest confirmation of my work is knowing that someone from the region has moved forward because of it.',
    'Was mich antreibt': 'What drives me',
    'Ich bringe gern Menschen zusammen. Und steht jemand vor einem Problem, lasse ich nicht locker, bis es gelöst ist. Diese Haltung steckt in jedem Projekt: Ich höre zu, verstehe, was Ihr Unternehmen besonders macht, und sorge dafür, dass genau die richtigen Menschen es sehen, auf Social Media.': 'I love bringing people together. And when someone faces a problem, I do not let go until it is solved. That attitude runs through every project: I listen, understand what makes your business special and make sure exactly the right people see it, on social media.',
    'Persönlich und ohne Umwege. Vom ersten Gespräch bis zur letzten Freigabe sprechen Sie direkt mit mir, nicht mit einer Hierarchie. Gemeinsam klären wir, wen Sie erreichen möchten. Daraus entstehen Beiträge, Storys und Reels, die Einblick in Ihre Arbeit geben und den Weg zur Anfrage kurz halten.': 'Personal and direct. From the first conversation to the final approval you speak directly with me, not with a hierarchy. Together we clarify whom you want to reach. From that come posts, stories and reels that offer a look into your work and keep the path to an enquiry short.',
    'Abseits des Ateliers': 'Beyond the atelier',
    'Abseits des Ateliers finde ich meinen Ausgleich in der Natur, zwischen Seen und Bergen direkt vor der Haustür. Der Sport schenkt mir Klarheit und Ausdauer, ein gutes Buch neue Perspektiven. Beides nehme ich mit zurück in jedes Projekt.': 'Beyond the atelier I find my balance in nature, among the lakes and mountains right on my doorstep. Sport gives me clarity and stamina, a good book new perspectives. I bring both back into every project.',
    'Das Team': 'The team',
    'Ein Atelier.': 'One atelier.',
    'Ein Ansprechpartner.': 'One point of contact.',
    'Life Changing Thing ist bewusst klein. Das ist kein Mangel, sondern ein Versprechen: Ihr Projekt landet nie in einer Warteschlange.': 'Life Changing Thing is deliberately small. That is not a shortcoming but a promise: your project never ends up in a queue.',
    'Ein Ansprechpartner, der Ihr Unternehmen kennt und jede Entscheidung selbst verantwortet.': 'One point of contact who knows your business and takes responsibility for every decision.',
    'Strategie, Gestaltung und Umsetzung greifen nahtlos ineinander, weil sie im selben Kopf entstehen.': 'Strategy, design and execution interlock seamlessly because they are conceived in the same mind.',
    'Gut vernetzt': 'Well connected',
    'Für größere Vorhaben holt Sebastien Gratz erfahrene Partner an den Tisch. Ihr Ansprechpartner bleibt derselbe.': 'For larger projects Sebastien Gratz brings experienced partners to the table. Your point of contact stays the same.',
    'Ein Gespräch vereinbaren': 'Arrange a conversation',
    'Manche Begegnungen verändern ein Leben. Life Changing Thing ist aus der Überzeugung entstanden, dass man solche Begegnungen nicht dem Zufall überlassen muss.': 'Some encounters change a life. Life Changing Thing was born from the conviction that such encounters need not be left to chance.',
    'Am Anfang steht ein Mensch': 'It begins with a person',
    'Sebastien Gratz hat eine Gabe, die sich in kein Berufsbild fassen lässt: Er bringt Menschen zusammen. Wer ihm von einer Idee erzählt, geht selten mit leeren Händen. Meist mit einem Namen, einem Kontakt, einem nächsten Schritt.': 'Sebastien Gratz has a gift that fits no job description: he brings people together. Whoever shares an idea with him rarely leaves empty-handed. Usually with a name, a contact, a next step.',
    'Wo andere ein Problem sehen, beginnt für ihn die eigentliche Arbeit. Er hört zu, fragt nach und sucht so lange, bis sich eine Lösung findet. Nicht aus Pflicht, sondern weil ihn nichts mehr freut, als wenn es für einen anderen Menschen weitergeht.': 'Where others see a problem, his real work begins. He listens, asks and keeps searching until a solution appears. Not out of duty, but because nothing pleases him more than seeing someone else move forward.',
    'Aus einer Haltung wird ein Atelier': 'From a conviction to an atelier',
    '2026 hat er daraus ein Atelier gemacht, in Traunstein. Die Frage blieb dieselbe, nur die Werkzeuge wurden größer: Wie wird sichtbar, was ein Unternehmen wirklich besonders macht? Und wie findet es zu den Menschen, die genau danach suchen?': 'In 2026 he turned it into an atelier in Traunstein. The question stayed the same, only the tools grew: how do you make visible what truly sets a business apart? And how does it find the people who are looking for exactly that?',
    'Heute hilft er Unternehmen dort, wo der erste Eindruck entsteht: auf Social Media. Ein Feed mit Haltung. Jedes Produkt von LCT verfolgt dasselbe Ziel: Menschen zusammenzuführen, die zueinander gehören.': 'Today he helps businesses where first impressions are made: on social media. A feed with character. Every LCT product pursues the same aim: to bring together people who belong together.',
    'Ein Name als Versprechen': 'A name as a promise',
    'Für einen Inhaber kann der richtige Auftritt auf Social Media und im Netz alles verändern: ein voller Kalender statt stiller Wochen, die Anfrage, auf die man lange gewartet hat, die Freiheit, sich wieder ganz dem eigenen Handwerk zu widmen. Das ist keine Werbung. Das ist ein anderes Leben.': 'For an owner, the right presence on social media and online can change everything: a full calendar instead of quiet weeks, the enquiry you have long been waiting for, the freedom to devote yourself fully to your craft again. That is not advertising. That is a different life.',
    'Deshalb heißt das Atelier Life Changing Thing. Der Name ist kein Slogan, sondern ein Maßstab. An ihm misst Sebastien Gratz jede Arbeit, die das Atelier verlässt.': 'That is why the atelier is called Life Changing Thing. The name is not a slogan but a standard. Sebastien Gratz measures every piece of work that leaves the atelier against it.',
    'Was wir gestalten, soll nicht nur gefallen.': 'What we design should do more than please.',
    'Es soll etwas verändern.': 'It should change something.',

    // Instagram
    'LCT auf': 'LCT on',
    'Profil auf Instagram öffnen': 'Open profile on Instagram',

    // Legal notice
    'Anbieter gemäß § 5 DDG': 'Provider according to § 5 DDG',
    'Geschäftsinhaber · LCT · Einzelunternehmen': 'Owner · LCT · Sole proprietorship',
    'Kontakt': 'Contact',
    'E-Mail': 'Email',
    'Telefon': 'Phone',

    // Privacy
    'Verantwortlicher': 'Controller',
    'Sebastien Gratz, Geschäftsinhaber, LCT (Einzelunternehmen)': 'Sebastien Gratz, owner, LCT (sole proprietorship)',
    'Bei Fragen zur Verarbeitung Ihrer Daten erreichen Sie uns per E-Mail oder telefonisch.': 'If you have questions about how your data is processed, you can reach us by email or phone.',
    'Besuch der Website': 'Visiting the website',
    'Wir stellen diese Website über GitHub Pages bereit, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf übermittelt Ihr Browser technische Daten wie IP-Adresse, Zeitpunkt, angeforderte Seite und Browserkennung an die Hosting-Infrastruktur. Diese Angaben dienen der Auslieferung der Seite, der Fehleranalyse und dem Schutz vor Missbrauch. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und zuverlässigen Betrieb gemäß Art. 6 Abs. 1 Buchst. f DSGVO.': 'We provide this website via GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you visit it, your browser transmits technical data such as IP address, time, requested page and browser identifier to the hosting infrastructure. This data is used to deliver the page, analyse errors and protect against misuse. The legal basis is our legitimate interest in secure and reliable operation under Art. 6(1)(f) GDPR.',
    'Die Speicherdauer technischer Daten richtet sich nach dem jeweiligen Sicherheits- und Diagnosezweck sowie gesetzlichen Aufbewahrungspflichten. GitHub verarbeitet die Daten auch in den USA; die Übermittlung stützt sich auf das EU-US Data Privacy Framework, dem GitHub angeschlossen ist, sowie auf Standardvertragsklauseln. Informationen zur Speicherung, zu Empfängern und zu internationalen Übermittlungen finden Sie in der': 'How long technical data is stored depends on the respective security and diagnostic purpose and on statutory retention obligations. GitHub also processes the data in the USA; the transfer is based on the EU-US Data Privacy Framework, which GitHub has joined, and on standard contractual clauses. Information on storage, recipients and international transfers can be found in the',
    'Datenschutzerklärung von GitHub': 'GitHub Privacy Statement',
    'Wenn Sie das Designstudio oder die Sprachwahl verwenden, speichert Ihr Browser Ihre Auswahl für diesen Tab im Sitzungsspeicher. Mit „Zurücksetzen“ löschen Sie die Gestaltungswahl. LCT setzt auf diesen Seiten keine eigenen Analyse- oder Werbe-Cookies ein. Schrift, Logo und Seiteninhalte werden lokal beziehungsweise mit den Dateien der Website geladen.': 'If you use the Design Studio or the language switch, your browser stores your choice for this tab in session storage. “Reset” deletes your design choice. LCT does not use its own analytics or advertising cookies on these pages. Fonts, logo and page content are loaded locally with the website’s files.',
    'E-Mail, Telefon und Projektanfragen': 'Email, phone and project enquiries',
    'Die Projektplanung erstellt aus Ihrer Auswahl und Ihrem Text einen Entwurf in Ihrem E-Mail-Programm. Erst wenn Sie ihn dort versenden, erhält LCT Ihre Nachricht. Sie können uns auch direkt per E-Mail oder Telefon kontaktieren.': 'The project form turns your selection and text into a draft in your email app. LCT only receives your message once you send it from there. You can also contact us directly by email or phone.',
    'Wir verwenden Ihre Kontaktdaten und den Inhalt Ihrer Anfrage zur Bearbeitung. Bei Vertragsanbahnung oder Vertragserfüllung gilt Art. 6 Abs. 1 Buchst. b DSGVO. Bei anderen Anfragen stützen wir die Verarbeitung auf unser berechtigtes Interesse an der Kommunikation gemäß Art. 6 Abs. 1 Buchst. f DSGVO. Je nach Kontaktweg verarbeiten auch E-Mail- oder Telekommunikationsdienstleister die für die Übermittlung erforderlichen Daten.': 'We use your contact details and the content of your enquiry to process it. For pre-contractual steps or the performance of a contract, Art. 6(1)(b) GDPR applies. For other enquiries, we base the processing on our legitimate interest in communication under Art. 6(1)(f) GDPR. Depending on the contact channel, email or telecommunications providers also process the data required for transmission.',
    'Wir bewahren die Korrespondenz auf, solange wir sie für die Bearbeitung, die Vertragsabwicklung oder die Wahrung rechtlicher Ansprüche benötigen. Soweit Aufbewahrungspflichten bestehen, speichern wir die betreffenden Unterlagen für deren gesetzliche Dauer. Sie entscheiden, welche Angaben Sie machen. Für eine Antwort brauchen wir einen Rückkanal und Informationen zu Ihrem Anliegen.': 'We keep correspondence for as long as we need it for processing, contract handling or asserting legal claims. Where retention obligations apply, we store the relevant documents for the statutory period. You decide what information you provide. To reply, we need a way to contact you and information about your request.',
    'Standortkarten': 'Location maps',
    'Der 3D-Standortplan nutzt lokal gespeicherte Wege von OpenStreetMap und Gebäudemodelle der Bayerischen Vermessungsverwaltung. Ihr Browser lädt das Modell zusammen mit dieser Website. Drehen und Zoomen erfolgen auf Ihrem Gerät.': 'The 3D location plan uses locally stored paths from OpenStreetMap and building models from the Bavarian Surveying Administration. Your browser loads the model together with this website. Rotating and zooming happen on your device.',
    'Wenn Sie „2D-Karte laden“ auswählen, ruft Ihr Browser die interaktive Standortkarte der OpenStreetMap Foundation ab. Dabei werden insbesondere Ihre IP-Adresse, Browserdaten, der Zeitpunkt und der angeforderte Kartenausschnitt an die Kartenserver übermittelt. OpenStreetMap liefert die Kartenausschnitte über ein weltweites Netz von Servern aus. Die Karte zeigt die Betriebsanschrift von LCT.': 'If you select “Load 2D map”, your browser fetches the interactive location map from the OpenStreetMap Foundation. In particular, your IP address, browser data, the time and the requested map section are transmitted to the map servers. OpenStreetMap delivers map tiles through a worldwide network of servers. The map shows LCT’s business address.',
    'Die Einbindung erfolgt mit Ihrer Einwilligung nach Art. 6 Abs. 1 Buchst. a DSGVO. Mit „2D-Karte schließen“ können Sie Ihre Einwilligung für weitere Kartenabrufe auf dieser Seite jederzeit widerrufen. Beim nächsten Seitenaufruf entscheiden Sie erneut. Die Verarbeitung vor dem Widerruf bleibt rechtmäßig. Über den separaten Kartenlink besuchen Sie den Anbieter direkt. Angaben zu Empfängern, Serverstandorten und Speicherdauer finden Sie in der': 'The map is embedded with your consent under Art. 6(1)(a) GDPR. With “Close 2D map” you can withdraw your consent to further map requests on this page at any time. You decide again on your next visit. Processing before withdrawal remains lawful. The separate map link takes you directly to the provider. Details on recipients, server locations and storage periods can be found in the',
    'Datenschutzerklärung der OpenStreetMap Foundation': 'OpenStreetMap Foundation privacy policy',
    'Ihre Rechte': 'Your rights',
    'Sie können Auskunft und Berichtigung verlangen. Unter den gesetzlichen Voraussetzungen haben Sie Anspruch auf Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Beruht die Verarbeitung auf einem berechtigten Interesse, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen. Schreiben Sie dafür an': 'You can request access and rectification. Where the legal requirements are met, you are entitled to erasure, restriction of processing and data portability. If processing is based on a legitimate interest, you may object on grounds relating to your particular situation. To do so, write to',
    'Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, etwa am Ort Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des mutmaßlichen Verstoßes. Für private Unternehmen in Bayern ist das': 'You can lodge a complaint with a data protection supervisory authority, for example where you live, where you work or where the alleged infringement occurred. For private companies in Bavaria, the responsible authority is the',
    'Bayerische Landesamt für Datenschutzaufsicht': 'Bavarian State Office for Data Protection Supervision',
    'zuständig.': '(BayLDA).',

    // Profilcheck page, homepage teaser, Designstudio tab and the fictional example profile
    "Profilcheck | Life Changing Thing": "Profile Check | Life Changing Thing",
    "Profilcheck von LCT: ein Instagram-Profil vor und nach unserer Arbeit, Schritt für Schritt auf dem iPhone erklärt.": "LCT profile check: an Instagram profile before and after our work, explained step by step on the iPhone.",
    "Self-Profil-Check": "Check your own profile",
    "Ihr Profil,": "Your profile,",
    "vorher und nachher.": "before and after.",
    "Links ein Profil, wie wir es oft vorfinden. Rechts dasselbe Profil nach unserer Arbeit. Scrollen Sie weiter, und wir gehen jede Änderung einzeln durch.": "On the left, a profile the way we often find it. On the right, the same profile after our work. Keep scrolling and we will go through every change one by one.",
    "Eigenes Profil prüfen lassen": "Have your profile checked",
    "Beispiel ansehen": "See the example",
    "Vorher": "Before",
    "Nachher": "After",
    "Scrollen": "Scroll",
    "Die Änderungen Schritt für Schritt": "The changes step by step",
    "Warum:": "Why:",
    "01 · Profilbild": "01 · Profile picture",
    "Erkennbar in jeder Größe": "Recognisable at any size",
    "Ein unscharfer Schnappschuss, der klein zu einem Farbfleck wird.": "A blurry snapshot that turns into a smudge of colour when small.",
    "Das Logo auf ruhigem Grund, auch als winziger Kreis sofort lesbar.": "The logo on a calm background, instantly readable even as a tiny circle.",
    "Ihr Profilbild erscheint überall, wo Sie auftauchen: in Kommentaren, in der Story-Leiste, in Nachrichten. Dort ist es oft kleiner als ein Fingernagel. Was man dort nicht erkennt, merkt sich niemand.": "Your profile picture appears wherever you show up: in comments, in the story bar, in messages. There it is often smaller than a fingernail. What nobody can recognise there, nobody remembers.",
    "02 · Name und Schrift": "02 · Name and type",
    "Ein Name, den man findet": "A name people can find",
    "„backstube_kornblume_official_2019“ und ein Name voller Emojis.": "“backstube_kornblume_official_2019” and a name full of emojis.",
    "„kornblume.backstube“, der Name in einer klaren Schrift und darunter, was Sie sind und wo.": "“kornblume.backstube”, the name in a clear typeface and, below it, what you are and where.",
    "Wer Sie sucht, tippt den Namen aus dem Gedächtnis. Kurze Namen ohne Jahreszahl findet man, lange vergisst man. Die Zeile „Bäckerei · Traunstein“ sagt in einer Sekunde, ob man richtig ist.": "People looking for you type your name from memory. Short names without a year are easy to find, long ones are forgotten. The line “Bakery · Traunstein” tells visitors in one second that they are in the right place.",
    "03 · Bio": "03 · Bio",
    "Drei Zeilen, ein nächster Schritt": "Three lines, one next step",
    "Begrüßung, Ausrufezeichen, „siehe Website“ und sechs Hashtags.": "A greeting, exclamation marks, “see website” and six hashtags.",
    "Was Sie machen, wann man kommen kann, und ein Link, der direkt zum Vorbestellen führt.": "What you do, when people can come by, and a link that leads straight to pre-ordering.",
    "Die Bio ist das Schaufenster. Sie beantwortet die Frage, die jeder Besucher hat: Was habe ich davon, und was mache ich jetzt? Ein klarer Link macht aus Neugier eine Anfrage.": "The bio is your shop window. It answers the question every visitor has: what is in it for me, and what do I do now? A clear link turns curiosity into an enquiry.",
    "04 · Highlights": "04 · Highlights",
    "Feste Themen statt Sammelsurium": "Clear topics instead of a jumble",
    "„Neu“, „2021“, „Bilder“, „Sonstiges“: Niemand weiß, was drinsteckt.": "“New”, “2021”, “Pictures”, “Misc”: nobody knows what is inside.",
    "Brot, Kuchen, Team, Bestellen. Jeder Kreis hält, was sein Titel verspricht.": "Bread, Cake, Team, Order. Every circle delivers what its title promises.",
    "Highlights sind das Menü Ihres Profils. Wer neu ist, findet in zwei Tipps, was er sucht, und muss nicht durch Hunderte Beiträge scrollen.": "Highlights are the menu of your profile. Newcomers find what they are looking for in two taps instead of scrolling through hundreds of posts.",
    "05 · Storys": "05 · Stories",
    "Jeden Tag ein Lebenszeichen": "A sign of life every day",
    "Die letzte Story ist fünf Wochen alt, der Ring um das Profilbild bleibt grau.": "The last story is five weeks old, the ring around the profile picture stays grey.",
    "Täglich eine kurze Story: früh am Ofen, eine Umfrage, ein Link zum Bestellen.": "A short story every day: early at the oven, a poll, a link to order.",
    "Der farbige Ring zeigt, dass es Neues gibt, und hält Sie vorn in der Story-Leiste Ihrer Follower. Storys sind der Ort, an dem aus Followern Stammkunden werden.": "The coloured ring shows there is something new and keeps you at the front of your followers’ story bar. Stories are where followers become regulars.",
    "06 · Feed": "06 · Feed",
    "Ein Bild aus einem Guss": "One consistent picture",
    "Flyer, Screenshots, Memes, jedes Bild in einer anderen Farbe.": "Flyers, screenshots, memes, every image in a different colour.",
    "Ein Farbklima, eine Vorlage für Text, echte Bilder aus der Backstube.": "One colour mood, one template for text, real pictures from the bakery.",
    "Wer Ihr Profil öffnet, sieht zuerst neun Bilder auf einmal. Wirken sie wie aus einer Hand, wirkt das Unternehmen dahinter genauso: sorgfältig und verlässlich.": "Anyone who opens your profile first sees nine images at once. If they look as if they were made by one hand, the business behind them looks the same: careful and reliable.",
    "07 · Reels": "07 · Reels",
    "Die erste Sekunde entscheidet": "The first second decides",
    "Drei Sekunden Anlauf, verwackelt, ohne Untertitel.": "Three seconds of warm-up, shaky, no subtitles.",
    "Ein Satz, der neugierig macht, Schnitt alle zwei Sekunden, Untertitel Wort für Wort.": "One sentence that sparks curiosity, a cut every two seconds, subtitles word by word.",
    "Reels erreichen Menschen, die Sie noch nicht kennen. Wer in der ersten Sekunde nicht bleibt, wischt weiter. Wer bis zum Ende schaut, sorgt dafür, dass Instagram das Reel weiteren Menschen zeigt.": "Reels reach people who do not know you yet. Whoever does not stay for the first second swipes on. Whoever watches to the end makes Instagram show the reel to more people.",
    "Das Ergebnis": "The result",
    "Ein Profil, das für Sie arbeitet": "A profile that works for you",
    "Sieben Änderungen, keine davon Zauberei. Zusammen machen sie aus einem Profil, an dem man vorbeiwischt, eines, dem man folgt, bei dem man nachfragt und bestellt. Genau das bauen wir für Sie.": "Seven changes, none of them magic. Together they turn a profile people swipe past into one they follow, ask and order from. That is exactly what we build for you.",
    "Ihr Profil": "Your profile",
    "Nennen Sie uns Ihr Profil. Wir sehen es uns an und zeigen Ihnen, was wir ändern würden und warum: so wie oben im Beispiel, nur mit Ihrem echten Profil.": "Send us your profile. We take a look and show you what we would change and why: just like the example above, only with your real profile.",
    "Profil eingeben": "Enter your profile",
    "E-Mail an uns absenden": "Send us the email",
    "Ihren persönlichen Profilcheck erhalten": "Receive your personal profile check",
    "Netzwerk": "Network",
    "Instagram und TikTok": "Instagram and TikTok",
    "Ihr Profilname": "Your username",
    "Was soll besser werden?": "What should improve?",
    "(optional)": "(optional)",
    "Öffnet einen Entwurf in Ihrem E-Mail-Programm. Die Website speichert und sendet nichts.": "Opens a draft in your email program. The website neither stores nor sends anything.",
    "Das Profil im Beispiel oben ist erfunden. Alle Namen und Zahlen sind ausgedacht.": "The profile in the example above is fictional. All names and numbers are made up.",
    "ihr.unternehmen": "your.business",
    "Zum Beispiel: Mehr Anfragen über Instagram, ein einheitlicher Feed.": "For example: more enquiries via Instagram, a consistent feed.",
    "Bitte geben Sie Ihren Profilnamen ein.": "Please enter your username.",
    "Ein Profilname besteht aus Buchstaben, Zahlen, Punkt und Unterstrich.": "A username consists of letters, numbers, dots and underscores.",
    "Profilcheck": "Profile check",
    "Designstudio": "Design studio",
    "Wie wirkt Ihr Profil?": "How does your profile come across?",
    "Ein Profil vor und nach unserer Arbeit, Schritt für Schritt auf dem iPhone. Jede Änderung mit Begründung.": "A profile before and after our work, step by step on the iPhone. Every change with its reason.",
    "Profilbild und Name": "Profile picture and name",
    "Bio und Highlights": "Bio and highlights",
    "Storys, Feed und Reels": "Stories, feed and reels",
    "Zum Profilcheck": "Go to the profile check",
    "Wie wirkt Ihr Profil": "How does your profile land",
    "in drei Sekunden?": "in three seconds?",
    "Scrollen Sie durch ein Profil vor und nach unserer Arbeit. Jede Änderung mit Begründung.": "Scroll through a profile before and after our work. Every change with its reason.",
    "Fiktives Beispiel": "Fictional example",
    "Fiktives Beispielprofil": "Fictional example profile",
    "Persönlicher Blog": "Personal blog",
    "Bäckerei · Traunstein": "Bakery · Traunstein",
    "Willkommen auf unserer Seite!!! 😍😍 Öffnungszeiten siehe Website. Like & Follow 🙏 #bäckerei #lecker #food #instafood #traunstein #brot": "Welcome to our page!!! 😍😍 Opening hours see website. Like & Follow 🙏 #bakery #yummy #food #instafood #traunstein #bread",
    "Sauerteig, Zeit und Handwerk.": "Sourdough, time and craft.",
    "Täglich frisch ab 6 Uhr.": "Fresh every day from 6 am.",
    "🔗 Brot vorbestellen": "🔗 Pre-order bread",
    "Nachricht": "Message",
    "Neu": "New",
    "Brot": "Bread",
    "Kuchen": "Cake",
    "Bilder": "Pictures",
    "Sonstiges": "Misc",
    "Bestellen": "Order",
    "Sauerteig · Teil 1": "Sourdough · Part 1",
    "Sauerteig · Teil 2": "Sourdough · Part 2",
    "Sauerteig · Teil 3": "Sourdough · Part 3",
    "Dein Brot hat Zeit verdient": "Your bread deserves time",
    "AKTION!!!": "SALE!!!",
    "Brot der Woche": "Bread of the week",
    "Ab 6 Uhr frisch": "Fresh from 6 am",
    "Der erste Laib": "The first loaf",
    "Ofen um 4 Uhr": "Oven at 4 am",
    "Montag…": "Monday…",
    "Hinter dem Ofen": "Behind the oven",
    "Kruste hören": "Hear the crust",
    "Jetzt vorbestellen": "Pre-order now",
    "Vorbestellen so": "How to pre-order",
    "Startseite": "Home",
    "Freunde": "Friends",
    "Posteingang": "Inbox",
    "Story ansehen": "View story",
    "Profilbild": "Profile picture",
    "Logo statt Schnappschuss: auch in der kleinsten Größe sofort erkennbar.": "A logo instead of a snapshot: instantly recognisable even at the smallest size.",
    "Name und Schrift": "Name and type",
    "Kurzer Name, eine Schrift: leicht zu finden und wirkt wie eine Marke.": "A short name, one typeface: easy to find and looks like a brand.",
    "Drei Zeilen: was Sie machen, wo, und was man als Nächstes tun soll.": "Three lines: what you do, where, and what to do next.",
    "Feste Themen statt Sammelsurium: Besucher finden sofort, was sie suchen.": "Clear topics instead of a jumble: visitors find what they are looking for right away.",
    "Jeden Tag eine Story: Der farbige Ring zeigt, dass es Neues gibt, und hält Sie in der Story-Leiste Ihrer Follower vorn.": "A story every day: the coloured ring shows there is something new and keeps you at the front of your followers’ story bar.",
    "Vorschaubilder": "Thumbnails",
    "Ein Farbklima, eine Vorlage: Der Feed wirkt wie aus einem Guss.": "One colour mood, one template: the feed looks all of a piece.",
    "Ein Hook in der ersten Sekunde und Untertitel: Mehr Menschen schauen bis zum Ende, der Algorithmus zeigt das Reel weiter.": "A hook in the first second and subtitles: more people watch to the end, and the algorithm shows the reel to more people.",
    "Erreichte Konten": "Accounts reached",
    "Videoaufrufe": "Video views",
    "Profilaufrufe": "Profile views",
    "48 Stunden Teigruhe": "48 hours of resting dough",
    "Roggen mit Kruste": "Rye with a crust",
    "Donnerstag und Samstag": "Thursday and Saturday",
    "jeden Montag neu": "new every Monday",
    "Apfelkuchen": "Apple cake",
    "nur am Wochenende": "weekends only",
    "Torten auf Bestellung": "Cakes to order",
    "drei Tage Vorlauf": "three days’ notice",
    "Lena, Bäckermeisterin": "Lena, master baker",
    "seit 2014 in der Backstube": "in the bakery since 2014",
    "Um 3 Uhr geht das Licht an": "The lights go on at 3 am",
    "So bestellen Sie": "How to order",
    "Brot wählen, Abholtag nennen, fertig": "Choose your bread, name a pickup day, done",
    "Abholen ab 6 Uhr": "Pick up from 6 am",
    "direkt in der Backstube": "right at the bakery",
    "Screenshot vom Aushang": "Screenshot of the notice",
    "Sommerfest 2021 🎉": "Summer party 2021 🎉",
    "Ansicht": "View",
    "Änderungen": "Changes",
    "Beispiele ansehen": "See examples",
    "Reichweite, fiktive Werte": "Reach, fictional values",
    "Warum unser Brot 48 Stunden ruht": "Why our bread rests for 48 hours",
    "neues video 😅 #bäckerei #lecker #food #instafood": "new video 😅 #bakery #yummy #food #instafood",
    "So sieht eine Story aus, die man ansieht: frühes Bild, Umfrage, Link zum Bestellen.": "This is what a story people actually watch looks like: an early picture, a poll, a link to order.",
    "Die letzte Story ist fünf Wochen alt. Wer gerade schaut, sieht nichts Neues.": "The last story is five weeks old. Whoever looks now sees nothing new.",
    "Feste Themen mit klaren Titeln: Wer neu auf das Profil kommt, findet in zwei Tipps Brot, Kuchen, Team und Bestellung. Wischen Sie zum nächsten Highlight.": "Clear topics with clear titles: newcomers find bread, cake, team and ordering in two taps. Swipe to the next highlight.",
    "Neu, 2021, Bilder, Sonstiges: Niemand weiß, was drinsteckt, also tippt niemand darauf. Wischen Sie zum nächsten Highlight.": "New, 2021, Pictures, Misc: nobody knows what is inside, so nobody taps. Swipe to the next highlight.",
    "Hook in der ersten Sekunde, Untertitel Wort für Wort: Auch ohne Ton schaut man bis zum Ende.": "A hook in the first second, subtitles word by word: people watch to the end even without sound.",
    "Langer Anlauf, kein Untertitel, verwackelt: Die meisten wischen nach zwei Sekunden weiter.": "A long warm-up, no subtitles, shaky: most people swipe on after two seconds.",
    "vor 2 Std.": "2 h ago",
    "vor 5 Wo.": "5 w ago",
    "Wieder wie vorher.": "Back to before.",
    "Alles verbessert. So wirkt ein Profil, das Anfragen bringt.": "Everything improved. This is how a profile that brings enquiries comes across.",
    "Ein fiktives Profil, so wie wir es oft vorfinden. Tippen Sie auf eine Änderung.": "A fictional profile, the way we often find them. Tap a change.",
    "Link-Klicks": "Link clicks",
    "Dinkel-Sauerteig": "Spelt sourdough",
    "NEU!!!": "NEW!!!",
    "Schauen noch zu": "Still watching",
    "Alles verbessern": "Improve everything",
    "Reichweite · 30 Tage": "Reach · 30 days",
    "Fiktive Werte": "Fictional values",
    "Reels bis zum Ende angesehen": "Reels watched to the end",
    "Aufrufe je Story": "Views per story",
    "Storys in 7 Tagen": "Stories in 7 days",
    "4:12 Uhr.": "4:12 am.",
    "Der Ofen ist heiß.": "The oven is hot.",
    "Kruste oder weich?": "Crusty or soft?",
    "Kruste": "Crusty",
    "Weich": "Soft",
    "Brot der Woche:": "Bread of the week:",
    "🔗 Vorbestellen": "🔗 Pre-order",
    "HEUTE OFFEN!!! 😀😀": "OPEN TODAY!!! 😀😀",
    "Dein Brot": "Your bread",
    "hat Zeit": "deserves",
    "verdient.": "time.",
    "✓ Hook in Sekunde 1": "✓ Hook in second 1",
    "✓ Schnitt alle 2 Sekunden": "✓ A cut every 2 seconds",
    "✓ Untertitel, auch ohne Ton klar": "✓ Subtitles, clear even without sound",
    "…also, hallo, äh, heute zeigen wir mal…": "…so, hello, uh, today we’re going to show…",
    "✕ Drei Sekunden Anlauf": "✕ Three seconds of warm-up",
    "✕ Verwackelt und dunkel": "✕ Shaky and dark",
    "✕ Keine Untertitel": "✕ No subtitles",
    "Folge ich": "Following",
    "Für dich": "For You",
    "🔗 Jetzt vorbestellen": "🔗 Pre-order now",
    "Nachricht senden …": "Send message …",
    "Originalton": "Original audio",
    // Test rebuild
    "LCT gestaltet und betreut Social-Media-Auftritte für Unternehmen: persönlich, aus einer Hand, aus Traunstein.": "LCT designs and runs social media presences for businesses: personal, from a single source, based in Traunstein.",
    "Social-Media-Atelier · Traunstein": "Social media atelier · Traunstein",
    "Profile, die": "Profiles that",
    "Anfragen bringen.": "bring enquiries.",
    "Ich gestalte und betreue Social-Media-Auftritte für Unternehmen, die online so überzeugen sollen wie im persönlichen Gespräch. Aus einer Hand, und für größere Vorhaben mit erfahrenen Partnern.": "I design and run social media presences for businesses that should be as convincing online as they are in person. All from a single source, with experienced partners for larger projects.",
    "Profilcheck ansehen": "See the profile check",
    "Ein Ansprechpartner von Anfang bis Ende": "One contact from start to finish",
    "Sie sehen jedes Konzept, bevor etwas erscheint": "You see every concept before anything goes live",
    "Jeden Monat ein klarer Bericht": "A clear report every month",
    "Zum Profilcheck: ein Profil vor und nach unserer Arbeit": "To the profile check: a profile before and after our work",
    "Fiktives Beispiel · Schritt für Schritt erklärt": "Fictional example · explained step by step",
    "Unsere Geschichte": "Our story",
    "Der Gründer": "The founder",
    "Ein Fokus:": "One focus:",
    "Social Media.": "social media.",
    "Sechs Leistungen, einzeln oder kombiniert. Jede wird auf Ihre Marke zugeschnitten, keine kommt von der Stange.": "Six services, on their own or combined. Each one is tailored to your brand, none comes off the rack.",
    "Für Inhaber, die selbst das Gesicht ihrer Marke sind. Ich schärfe Ihre Positionierung und mache Sie sichtbar, ohne dass es gestellt wirkt.": "For owners who are the face of their brand. I sharpen your positioning and make you visible without it ever looking staged.",
    "Neueröffnung, neues Produkt, neuer Standort: Ich plane die Kampagne vom ersten Teaser bis zum großen Abend, Event-Content inklusive.": "New opening, new product, new location: I plan the campaign from the first teaser to the big night, event content included.",
    "Planung, Produktion, Veröffentlichung und Community: Ich führe Ihren Kanal Monat für Monat. Sie erhalten jeden Monat einen klaren Bericht.": "Planning, production, publishing and community: I run your channel month after month. You receive a clear report every month.",
    "Pakete ansehen": "View packages",
    "Pakete": "Packages",
    "Monat für Monat plane, produziere und betreue ich Ihren Auftritt, während Sie sich auf Ihr Geschäft konzentrieren. Sie haben einen festen Ansprechpartner und jeden Monat einen klaren Bericht.": "Month after month I plan, produce and manage your presence while you focus on your business. You have one fixed contact and a clear report every month.",
    "Präsenz": "Presence",
    "Regelmäßig sichtbar": "Visible on a regular basis",
    "Präsenz anfragen": "Enquire about Presence",
    "Auftritt": "Full presence",
    "Alles aus Präsenz": "Everything in Presence",
    "Auftritt anfragen": "Enquire about Full presence",
    "Wachstum": "Growth",
    "Mit bezahlter Reichweite": "With paid reach",
    "Alles aus Auftritt": "Everything in Full presence",
    "Wachstum anfragen": "Enquire about Growth",
    "Ich höre zu: wen Sie erreichen möchten, wofür Ihre Marke steht und woran wir den Erfolg messen.": "I listen: who you want to reach, what your brand stands for and how we will measure success.",
    "Ich produziere, veröffentliche und begleite Ihren Auftritt, auf Wunsch Monat für Monat im Abonnement.": "I produce, publish and support your presence, month after month on subscription if you wish.",
    "höre ich zu.": "I listen.",
    "Preise auf Anfrage. Das genaue Angebot erhalten Sie nach dem Erstgespräch.": "Prices on request. You will receive the exact offer after our first meeting.",
    "Erzählen Sie mir, was Sie vorhaben. Sie erhalten eine persönliche Antwort von Sebastien Gratz, keine Standardmail.": "Tell me what you have in mind. You will receive a personal reply from Sebastien Gratz, not a standard email.",
    "Social-Media-Atelier · Traunstein · DE | EN": "Social media atelier · Traunstein · DE | EN"
  };

  // Words that only make sense inside one heading.
  const SCOPED = {
    '#hero-title': { 'Webdesign': 'Webdesign' },
    '#pc-end-title': { 'Wie wirkt': 'How does', 'Ihr': 'your', 'Profil?': 'profile come across?' },
    '#process-title': { 'So': 'This', 'kann': 'is', 'Ihr': 'how', 'Projekt': 'projects', 'starten': 'begin' }
  };

  const ATTRS = ['aria-label', 'title', 'placeholder', 'alt', 'content'];
  const SKIP = new Set(['SCRIPT', 'STYLE', 'KBD', 'NOSCRIPT', 'TEXTAREA']);
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const originals = new Map(); // node -> German text, to switch back
  const attrOriginals = new Map(); // element -> {attr: German}
  const titleDe = document.title;
  let lang = 'de';
  try { if (sessionStorage.getItem(KEY) === 'en') lang = 'en'; } catch {}

  function lookup(text, node) {
    for (const [sel, map] of Object.entries(SCOPED)) {
      if (node.parentElement?.closest(sel) && Object.hasOwn(map, text)) return map[text];
    }
    return Object.hasOwn(EN, text) ? EN[text] : null;
  }

  function translateText(node) {
    const raw = node.nodeValue;
    const key = norm(raw);
    if (!key) return;
    const en = lookup(key, node);
    if (en == null || en === key) return;
    if (!originals.has(node)) originals.set(node, raw);
    const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
    node.nodeValue = lead + en + tail;
  }

  function translateAttrs(el) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v) continue;
      if (a === 'content' && !(el.tagName === 'META' && /description/.test(el.getAttribute('name') || el.getAttribute('property') || ''))) continue;
      const en = EN[norm(v)];
      if (!en || en === v) continue;
      const store = attrOriginals.get(el) || {};
      if (!(a in store)) store[a] = v;
      attrOriginals.set(el, store);
      el.setAttribute(a, en);
    }
  }

  function walk(rootNode) {
    if (rootNode.nodeType === 3) { if (!SKIP.has(rootNode.parentElement?.tagName)) translateText(rootNode); return; }
    if (rootNode.nodeType === 1 && rootNode.tagName === 'TEXTAREA') { translateAttrs(rootNode); return; }
    if (rootNode.nodeType !== 1 || SKIP.has(rootNode.tagName)) return;
    translateAttrs(rootNode);
    const tw = document.createTreeWalker(rootNode, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => {
        if (n.nodeType !== 1 || !SKIP.has(n.tagName)) return NodeFilter.FILTER_ACCEPT;
        if (n.tagName === 'TEXTAREA') translateAttrs(n); // keep its placeholder translatable
        return NodeFilter.FILTER_REJECT;
      }
    });
    let n;
    while ((n = tw.nextNode())) n.nodeType === 3 ? translateText(n) : translateAttrs(n);
  }

  function restore() {
    for (const [node, de] of originals) node.nodeValue = de;
    for (const [el, store] of attrOriginals) for (const [a, v] of Object.entries(store)) el.setAttribute(a, v);
    originals.clear(); attrOriginals.clear();
  }

  const observer = new MutationObserver(records => {
    if (lang !== 'en') return;
    observer.disconnect();
    for (const r of records) {
      if (r.type === 'characterData') { originals.delete(r.target); translateText(r.target); }
      else if (r.type === 'attributes') { attrOriginals.get(r.target) && delete attrOriginals.get(r.target)[r.attributeName]; translateAttrs(r.target); }
      else r.addedNodes.forEach(walk);
    }
    observe();
  });
  function observe() {
    observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  function apply(next, save = true) {
    lang = next;
    root.lang = next;
    if (save) { try { sessionStorage.setItem(KEY, next); } catch {} }
    observer.disconnect();
    if (next === 'en') {
      walk(document.head); walk(document.body);
      document.title = EN[norm(document.title)] || document.title;
    } else {
      restore();
      document.title = titleDe;
    }
    observe();
    for (const b of document.querySelectorAll('.lang-switch button')) b.setAttribute('aria-pressed', String(b.dataset.lang === next));
    for (const box of document.querySelectorAll('.lang-switch')) box.dataset.active = next;
    window.dispatchEvent(new CustomEvent('lct-lang-change', { detail: next }));
  }

  // For scripts that build strings outside the DOM (validation messages, mail drafts).
  window.lctLang = () => lang;
  window.lctT = text => (lang === 'en' && EN[text]) || text;

  function buildSwitch() {
    const header = document.querySelector('.site-header .header-inner');
    if (!header || header.querySelector('.lang-switch')) return;
    const box = document.createElement('div');
    box.className = 'lang-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Sprache · Language');
    box.dataset.active = lang;
    box.innerHTML = '<span class="lang-thumb" aria-hidden="true"></span><button type="button" data-lang="de" lang="de" aria-pressed="true" title="Deutsch">DE</button><button type="button" data-lang="en" lang="en" aria-pressed="false" title="English">EN</button>';
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function choose(next) {
      if (next === lang) return;
      box.dataset.active = next;
      if (reduce) { apply(next); return; }
      // Soft cross-fade: dim the page, swap the words, bring it back.
      root.classList.add('lang-swap');
      setTimeout(() => { apply(next); requestAnimationFrame(() => root.classList.remove('lang-swap')); }, 200);
    }
    box.addEventListener('click', e => {
      const b = e.target.closest('button[data-lang]');
      if (b) choose(b.dataset.lang); else choose(lang === 'de' ? 'en' : 'de');
    });
    box.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const next = e.key === 'ArrowLeft' ? 'de' : 'en';
      choose(next);
      box.querySelector(`[data-lang=${next}]`).focus();
    });
    // Light follows the pointer across the switch.
    box.addEventListener('pointermove', e => {
      const r = box.getBoundingClientRect();
      box.style.setProperty('--px', `${e.clientX - r.left}px`);
    });
    // Top right corner: next to the navigation (or the back link on subpages).
    const end = document.createElement('div');
    end.className = 'header-end';
    const anchor = header.querySelector(':scope > .site-nav, :scope > .back-home');
    if (anchor) { anchor.before(end); end.append(anchor); }
    else header.append(end);
    end.append(box);
    // English legal pages: courtesy translation note.
    // The 404 page borrows the legal layout but is not a legal text.
    const article = document.querySelector('.legal-body article:not([data-no-lang-note])');
    if (article) {
      const note = document.createElement('p');
      note.className = 'lang-note';
      note.setAttribute('lang', 'en');
      note.textContent = 'This is a courtesy translation. Only the German version is legally binding.';
      article.querySelector('h1')?.after(note);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildSwitch();
    apply(lang, false);
  });
})();
