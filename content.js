/* =========================================================
   ALTUM – ТУК СЕ СМЕНЯТ ТЕКСТОВЕТЕ И АЛБУМИТЕ
   - Текстовете са в три езика: es (испански), en (английски), bg (български)
   - Нов албум: копирай един блок в ALBUMS, смени slug, имената и count,
     и сложи снимките в img/<slug>/01.jpg, 02.jpg ... (+ малки копия в img/<slug>/thumb/)
   ========================================================= */

const SITE = {
  phone: "624 99 33 14",
  whatsapp: "34624993314",
  facebook: "https://www.facebook.com/share/1dKvANpwEL/",
  address: "Calle Las Rosas 40, Tenerife",
  clarity: "zvptls48x6",
  form: "",   // адресът на Google скрипта, който праща заявките на имейла; празно = формата отваря WhatsApp
  logo: "img/logo-mark.jpg",
  logoFull: "img/logo-full.jpg"
};

const ALBUMS = [
  { slug: "gradina-pateka", count: 34, cover: 32,
    name: { es: "Jardín nuevo con camino de piedra y drenaje", en: "New garden with a flagstone path and drainage", bg: "Нова градина с пътека от редени камъни и дренаж" },
    text: { es: "Drenaje con tuberías y arqueta, nivelación del terreno con miniexcavadora, aporte de tierra, camino y terraza de piedra natural colocada a mano y plantación del jardín.",
            en: "Drainage pipes and an inspection box, ground levelling with a mini excavator, new topsoil, a hand-laid natural flagstone path and patio, and garden planting.",
            bg: "Дренаж с тръби и шахта, подравняване на терена с мини багер, нова пръст, пътека и площадка от ръчно редени естествени камъни и засаждане на градината." } },
  { slug: "zhelyazna-pergola", count: 12, cover: 12,
    name: { es: "Pérgola de hierro", en: "Steel pergola", bg: "Желязна пергола" },
    text: { es: "Pérgola de tubo de acero soldado y pintado, apoyada en columnas y en el muro existente.",
            en: "Welded and painted steel box-section pergola, supported on posts and the existing wall.",
            bg: "Пергола от заварени и боядисани стоманени профили, стъпила на колони и на съществуващата стена." } },
  { slug: "mini-pergola-klima", count: 8, cover: 8,
    name: { es: "Mini pérgola para equipo de climatización", en: "Mini pergola for an outdoor AC / heat pump unit", bg: "Мини пергола за климатична система" },
    text: { es: "Pequeña pérgola de madera tratada con techo de chapa galvanizada para proteger la unidad exterior del sol y la lluvia.",
            en: "Small treated-timber pergola with a galvanised steel roof that shields the outdoor unit from sun and rain.",
            bg: "Малка пергола от обработено дърво с покрив от поцинкована ламарина, която пази външното тяло от слънце и дъжд." } },
  { slug: "pergola-marakuya", count: 20, cover: 20,
    name: { es: "Pérgola de madera para maracuyá", en: "Wooden pergola for passion fruit", bg: "Дървена пергола за маракуя" },
    text: { es: "Pérgola de madera para maracuyá: postes de tronco sobre piedras volcánicas, vigas y travesaños tratados.",
            en: "Wooden pergola for climbing passion fruit: round-log posts set on volcanic stones, with treated beams and rafters.",
            bg: "Дървена пергола за маракуя: колони от обли греди върху вулканични камъни, с обработени греди и напречници." } },
  { slug: "kartene-stalbishte", count: 15, cover: 2,
    name: { es: "Demolición de escalera, ampliación de puerta y saneamiento", en: "Stair demolition, door widening and drainage", bg: "Къртене на стълбище, разширяване на врата и канализация" },
    text: { es: "Demolición de una escalera, ampliación del hueco de la puerta con pilar de hormigón encofrado, nueva red de saneamiento con arquetas y canaleta.",
            en: "Demolition of a staircase, a widened door opening with a formed concrete column, and new drainage pipes with inspection boxes and a channel drain.",
            bg: "Къртене на стълбище, разширяване на отвора на вратата с бетонна колона в кофраж и нова канализация с ревизионни шахти и линеен отводнител." } },
  { slug: "garazh-staya", count: 30, cover: 24,
    name: { es: "Transformación de garaje en habitación", en: "Garage converted into a room", bg: "Трансформация на гараж във стая" },
    text: { es: "De garaje a habitación: demolición, nivelación del suelo, pladur hidrófugo, cajeado de tuberías, cierre del portón con bloques y suelo laminado.",
            en: "From garage to room: demolition, self-levelling floor, moisture-resistant drywall, boxed-in pipes, the garage door closed with blocks and a laminate floor.",
            bg: "От гараж до стая: къртене, саморазливна замазка, влагоустойчив гипсокартон, обшиване на тръби, зазиждане на гаражния отвор с блокчета и ламиниран паркет." } },
  { slug: "malka-darvena-kashta", count: 15, cover: 15,
    name: { es: "Pequeña casa de madera", en: "Small wooden house", bg: "Малка дървена къща" },
    text: { es: "Pequeña casa de madera en terreno de piedra: cimientos, suelo, estructura y techo.",
            en: "Small wooden house on rocky ground: foundations, floor, frame and roof.",
            bg: "Малка дървена къща на каменист терен: основи, под, конструкция и покрив." } },
  { slug: "voden-rezervoar", count: 28, cover: 10,
    name: { es: "Depósito de agua", en: "Water tank", bg: "Воден резервоар" },
    text: { es: "Armadura, encofrado, hormigonado y muros de un depósito de agua.",
            en: "Rebar, formwork, concrete pouring and walls of a water tank.",
            bg: "Армировка, кофраж, наливане на бетон и стени на воден резервоар." } },
  { slug: "darvena-pergola", count: 17, cover: 13,
    name: { es: "Pérgola de madera", en: "Wooden pergola", bg: "Дървена пергола" },
    text: { es: "Pérgola de troncos de madera con uniones a medida.",
            en: "Round-log timber pergola with custom-cut joints.",
            bg: "Пергола от обли дървени греди с ръчно изрязани връзки." } },
  { slug: "kupol-yoga-shala", count: 12, cover: 11,
    name: { es: "Cúpula de madera – Yoga Shala", en: "Wooden dome – Yoga Shala", bg: "Купол – Йога Шала" },
    text: { es: "Cúpula de madera para una sala de yoga.",
            en: "Timber dome built as a yoga hall.",
            bg: "Дървен купол, изграден като зала за йога." } },
  { slug: "darvena-kashta", count: 18, cover: 7,
    name: { es: "Estructura de madera para casa", en: "Timber house frame", bg: "Дървена конструкция за къща" },
    text: { es: "Estructura de troncos para una casa de montaña.",
            en: "Log frame for a mountain house.",
            bg: "Конструкция от обли греди за планинска къща." } },
  { slug: "glinen-kupol", count: 25, cover: 1,
    name: { es: "Cúpula de barro y paja", en: "Clay and straw dome", bg: "Глинен купол" },
    text: { es: "Cúpula de barro y paja sobre base de sacos de tierra.",
            en: "Clay and straw dome on an earthbag base.",
            bg: "Купол от глина и слама върху основа от чували с пръст." } },
  { slug: "lyulka-wakeup", count: 19, cover: 9,
    name: { es: "Columpio gigante – festival Wake Up", en: "Giant swing – Wake Up festival", bg: "Дървена люлка – фестивал „Събуди се“" },
    text: { es: "Columpio gigante de troncos para el festival Wake Up.",
            en: "Giant log swing built for the Wake Up festival.",
            bg: "Голяма люлка от обли греди за фестивала Wake Up / „Събуди се“." } }
];

/* ---------- АКАДЕМИЯ (Patreon) ----------
   patreon: линк към твоята Patreon страница, напр. "https://www.patreon.com/altum"
   beginners / professionals: цена на месец, напр. "5 €" (празно = „скоро“)
   free_videos: безплатни видеа от YouTube – само ID-то, напр. "dQw4w9WgXcQ"   */
const ACADEMY = {
  patreon: "",
  beginners: "",
  professionals: "",
  free_videos: []
};

const TEXT = {
  es: {
    home: "Inicio", gallery: "Galería", contact: "Contacto",
    tag: "Construcción y reformas en Tenerife",
    lead: "Hormigón, albañilería, enlucido, pintura y carpintería. Trabajamos en toda la isla.",
    wa: "Escríbenos por WhatsApp", call: "Llamar", wa_msg: "Hola Altum, me gustaría pedir un presupuesto.", see: "Ver trabajos",
    bio_title: "Sobre mí",
    bio: "Soy el constructor que está detrás de Altum. Vivo en Tenerife y trabajo tanto el hormigón y la albañilería como la madera, así que puedo encargarme de tu obra desde los cimientos hasta la última mano de pintura.",
    services: "Servicios",
    svc: [["Hormigón","Cimientos, losas, muros y depósitos."],["Albañilería","Muros de bloque y piedra."],["Enlucido","Revocos interiores y exteriores."],["Pintura","Interior y fachadas."],["Carpintería","Pérgolas, cúpulas y estructuras de madera."],["Reformas","Trabajos completos de principio a fin."]],
    recent: "Proyectos", photos: "fotos", back: "← Todos los proyectos",
    c_title: "Hablemos de tu obra",
    c_text: "Envía un mensaje o llama. Trabajamos en toda Tenerife.",
    phone: "Teléfono", area: "Zona", area_v: "Toda Tenerife", address: "Dirección", map: "Abrir en Google Maps",
    quote: "Presupuesto", q_title: "Pide presupuesto", q_lead: "Cuéntanos qué necesitas y añade fotos del lugar. Deja un teléfono para que podamos contactarte.", q_name: "Nombre", q_what: "¿Qué necesitas?", q_what_hint: "Por ejemplo: una pérgola de 4 × 3 m, un muro de bloque o pintar una fachada.", q_photos: "Fotos", q_photos_hint: "Opcional, hasta 10 fotos.", q_add: "Añadir fotos", q_remove: "Quitar foto", q_send: "Enviar solicitud", q_sending: "Enviando…", q_ok_title: "Solicitud enviada", q_ok: "¡Gracias! Te contactaremos por teléfono.", q_again: "Enviar otra solicitud", q_fail: "No se ha podido enviar la solicitud. Comprueba la conexión e inténtalo de nuevo, o envíala por WhatsApp y añade allí las fotos.", q_wa: "Enviar por WhatsApp", q_e_name: "Escribe tu nombre.", q_e_phone: "Escribe un teléfono en el que podamos llamarte.", q_e_what: "Cuéntanos brevemente qué necesitas.", q_e_photo: "Una de las fotos no se puede abrir. Prueba con otra.", q_e_max: "Puedes añadir hasta 10 fotos.", q_priv: "Usamos tus datos solo para responder a tu solicitud. Nos llega a nuestro correo de Gmail. Si quieres que borremos tus datos, escríbenos.", q_lead_wa: "Cuéntanos qué necesitas y deja un teléfono. Se abrirá WhatsApp con el texto listo y podrás añadir las fotos en el chat.", q_wa_next: "Pulsa «Enviar» en WhatsApp y añade las fotos en el chat. Si WhatsApp no se ha abierto, prueba desde aquí.", q_wa_open: "Abrir WhatsApp", q_priv_wa: "Usamos tus datos solo para responder a tu solicitud. Si quieres que los borremos, escríbenos.",
    foot: "Construcción en Tenerife",
    ck_text: "Usamos cookies de análisis (Microsoft Clarity) para ver de forma anónima cómo se usa la web y mejorarla. No se guardan datos personales como tu nombre o teléfono.", ck_yes: "Aceptar", ck_no: "Rechazar", ck_link: "Cookies",
    ac: "Academia", ac_title: "Academia Altum", ac_lead: "Aprende a construir con nosotros: vídeos paso a paso de obras reales en Tenerife y planos listos para usar. Algunos vídeos son gratis; el contenido completo está disponible por suscripción.", ac_free: "Vídeos gratuitos", ac_free_empty: "Los primeros vídeos gratuitos llegarán pronto.", ac_plans: "Planes de suscripción", per_month: "/ mes", soon: "Próximamente", join: "Suscribirse en Patreon", popular: "Más completo", b_items: ["Vídeos paso a paso para empezar", "Herramientas y materiales básicos", "Pérgolas, encofrados y trabajos sencillos", "Nuevos vídeos cada mes"], p_items: ["Todo lo del plan Beginners", "Vídeos detallados con trucos de oficio", "Carpetas con planos de casas, pérgolas y cúpulas", "Listas de materiales y medidas", "Preguntas directas al autor"], ac_how: "Cómo funciona", steps: [["Elige un plan", "Beginners o Professionals."], ["Suscríbete en Patreon", "Pago seguro con tarjeta o PayPal. Puedes cancelar cuando quieras."], ["Accede al contenido", "Vídeos y planos en tu cuenta de Patreon, desde el móvil o el ordenador."]], ac_note: "Los pagos y el acceso se gestionan en Patreon."
  },
  en: {
    home: "Home", gallery: "Gallery", contact: "Contact",
    tag: "Construction and renovation in Tenerife",
    lead: "Concrete, masonry, plastering, painting and carpentry. We work all over the island.",
    wa: "Message us on WhatsApp", call: "Call", wa_msg: "Hello Altum, I would like to ask for a quote.", see: "See our work",
    bio_title: "About me",
    bio: "I'm the builder behind Altum. I live in Tenerife and work with concrete and masonry as well as timber, so I can take your project from the foundations to the last coat of paint.",
    services: "Services",
    svc: [["Concrete","Foundations, slabs, walls and tanks."],["Masonry","Block and stone walls."],["Plastering","Interior and exterior render."],["Painting","Interiors and façades."],["Carpentry","Pergolas, domes and timber frames."],["Renovation","Complete jobs from start to finish."]],
    recent: "Projects", photos: "photos", back: "← All projects",
    c_title: "Let's talk about your project",
    c_text: "Send a message or call. We work all over Tenerife.",
    phone: "Phone", area: "Area", area_v: "All of Tenerife", address: "Address", map: "Open in Google Maps",
    quote: "Quote", q_title: "Get a quote", q_lead: "Tell us what you need and add photos of the place. Leave a phone number so we can get back to you.", q_name: "Name", q_what: "What do you need done?", q_what_hint: "For example: a 4 × 3 m pergola, a block wall or painting a façade.", q_photos: "Photos", q_photos_hint: "Optional, up to 10 photos.", q_add: "Add photos", q_remove: "Remove photo", q_send: "Send request", q_sending: "Sending…", q_ok_title: "Request sent", q_ok: "Thank you! We'll get back to you by phone.", q_again: "Send another request", q_fail: "The request could not be sent. Check your connection and try again, or send it on WhatsApp and add the photos there.", q_wa: "Send on WhatsApp", q_e_name: "Enter your name.", q_e_phone: "Enter a phone number we can call you on.", q_e_what: "Tell us briefly what you need.", q_e_photo: "One of the photos can't be opened. Try another one.", q_e_max: "You can add up to 10 photos.", q_priv: "We use your details only to answer your request. It arrives in our Gmail inbox. If you want us to delete your details, write to us.", q_lead_wa: "Tell us what you need and leave a phone number. WhatsApp will open with the text ready, and you can add photos in the chat.", q_wa_next: "Press Send in WhatsApp and add your photos in the chat. If WhatsApp didn't open, try from here.", q_wa_open: "Open WhatsApp", q_priv_wa: "We use your details only to answer your request. If you want us to delete them, write to us.",
    foot: "Construction in Tenerife",
    ck_text: "We use analytics cookies (Microsoft Clarity) to see anonymously how the site is used and improve it. No personal data such as your name or phone number is stored.", ck_yes: "Accept", ck_no: "Decline", ck_link: "Cookies",
    ac: "Academy", ac_title: "Altum Academy", ac_lead: "Learn to build with us: step-by-step videos from real projects in Tenerife and ready-to-use drawings. Some videos are free; the full content is available by subscription.", ac_free: "Free videos", ac_free_empty: "The first free videos are coming soon.", ac_plans: "Subscription plans", per_month: "/ month", soon: "Coming soon", join: "Join on Patreon", popular: "Most complete", b_items: ["Step-by-step videos to get started", "Basic tools and materials", "Pergolas, formwork and simple jobs", "New videos every month"], p_items: ["Everything in Beginners", "Detailed videos with trade secrets", "Folders with drawings of houses, pergolas and domes", "Material lists and measurements", "Direct questions to the author"], ac_how: "How it works", steps: [["Choose a plan", "Beginners or Professionals."], ["Subscribe on Patreon", "Secure payment by card or PayPal. Cancel any time."], ["Access the content", "Videos and drawings in your Patreon account, on phone or computer."]], ac_note: "Payments and access are handled by Patreon."
  },
  bg: {
    home: "Начало", gallery: "Галерия", contact: "Контакти",
    tag: "Строителство и ремонти в Тенерифе",
    lead: "Бетон, зидария, мазилка, боя и дърводелство. Работим на целия остров.",
    wa: "Пишете ни в WhatsApp", call: "Обадете се", wa_msg: "Здравейте, Altum! Бих искал оферта.", see: "Вижте проектите",
    bio_title: "За мен",
    bio: "Аз съм строителят зад Altum. Живея на Тенерифе и работя както с бетон и зидария, така и с дърво, затова мога да поема обекта ви от основите до последната ръка боя.",
    services: "Услуги",
    svc: [["Бетон","Основи, плочи, стени и резервоари."],["Зидария","Стени от блокчета и камък."],["Мазилка","Вътрешни и външни мазилки."],["Боя","Интериор и фасади."],["Дърводелство","Перголи, куполи и дървени конструкции."],["Ремонти","Цялостни ремонти от начало до край."]],
    recent: "Проекти", photos: "снимки", back: "← Всички проекти",
    c_title: "Да поговорим за вашия обект",
    c_text: "Пишете или се обадете. Работим на цялото Тенерифе.",
    phone: "Телефон", area: "Район", area_v: "Цялото Тенерифе", address: "Адрес", map: "Отвори в Google Maps",
    quote: "Оферта", q_title: "Поискайте оферта", q_lead: "Опишете какво искате да направим и добавете снимки на мястото. Оставете телефон, за да се свържем с вас.", q_name: "Име", q_what: "Какво искате да направим?", q_what_hint: "Например: пергола 4 × 3 м, стена от блокчета или боядисване на фасада.", q_photos: "Снимки", q_photos_hint: "По желание, до 10 снимки.", q_add: "Добавете снимки", q_remove: "Премахване на снимка", q_send: "Изпратете заявката", q_sending: "Изпраща се…", q_ok_title: "Заявката е изпратена", q_ok: "Благодарим! Ще се свържем с вас по телефона.", q_again: "Нова заявка", q_fail: "Заявката не можа да се изпрати. Проверете връзката и опитайте отново или я пратете в WhatsApp и добавете снимките там.", q_wa: "Пратете в WhatsApp", q_e_name: "Напишете името си.", q_e_phone: "Напишете телефон, на който да ви се обадим.", q_e_what: "Напишете накратко какво искате да направим.", q_e_photo: "Една от снимките не може да се отвори. Пробвайте с друга.", q_e_max: "Може да добавите до 10 снимки.", q_priv: "Използваме данните ви само за да отговорим на заявката. Тя пристига на имейла ни в Gmail. Ако искате да изтрием данните ви, пишете ни.", q_lead_wa: "Опишете какво искате да направим и оставете телефон. Ще се отвори WhatsApp с готовия текст, а снимките добавяте в чата.", q_wa_next: "Натиснете „Изпрати“ в WhatsApp и добавете снимките в чата. Ако WhatsApp не се е отворил, пробвайте оттук.", q_wa_open: "Отворете WhatsApp", q_priv_wa: "Използваме данните ви само за да отговорим на заявката. Ако искате да ги изтрием, пишете ни.",
    foot: "Строителство в Тенерифе",
    ck_text: "Използваме аналитични бисквитки (Microsoft Clarity), за да виждаме анонимно как се ползва сайтът и да го подобряваме. Не се пазят лични данни като име или телефон.", ck_yes: "Приемам", ck_no: "Отказвам", ck_link: "Бисквитки",
    ac: "Академия", ac_title: "Академия Altum", ac_lead: "Научете се да строите с нас: видеа стъпка по стъпка от реални обекти в Тенерифе и готови чертежи. Част от видеата са безплатни, а пълното съдържание е с абонамент.", ac_free: "Безплатни видеа", ac_free_empty: "Първите безплатни видеа идват скоро.", ac_plans: "Абонаментни планове", per_month: "/ месец", soon: "Скоро", join: "Абонирай се в Patreon", popular: "Най-пълен", b_items: ["Видеа стъпка по стъпка за начинаещи", "Основни инструменти и материали", "Перголи, кофраж и по-прости задачи", "Нови видеа всеки месец"], p_items: ["Всичко от Beginners", "Подробни видеа с тайните на занаята", "Папки с чертежи на къщи, перголи и куполи", "Списъци с материали и размери", "Директни въпроси към автора"], ac_how: "Как работи", steps: [["Изберете план", "Beginners или Professionals."], ["Абонирайте се в Patreon", "Сигурно плащане с карта или PayPal. Може да се откажете по всяко време."], ["Гледайте съдържанието", "Видеата и чертежите са в профила ви в Patreon, от телефон или компютър."]], ac_note: "Плащанията и достъпът се управляват от Patreon."
  }
};
