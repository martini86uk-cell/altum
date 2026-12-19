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
  logo: "img/logo-mark.jpg",
  logoFull: "img/logo-full.jpg"
};

const ALBUMS = [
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
  { slug: "kartene-stalbishte", count: 14, cover: 2,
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

const TEXT = {
  es: {
    home: "Inicio", gallery: "Galería", contact: "Contacto",
    tag: "Construcción y reformas en Tenerife",
    lead: "Hormigón, albañilería, enlucido, pintura y carpintería. Trabajamos en toda la isla.",
    wa: "Escríbenos por WhatsApp", call: "Llamar", wa_msg: "Hola Altum, me gustaría pedir un presupuesto.", see: "Ver trabajos",
    services: "Servicios",
    svc: [["Hormigón","Cimientos, losas, muros y depósitos."],["Albañilería","Muros de bloque y piedra."],["Enlucido","Revocos interiores y exteriores."],["Pintura","Interior y fachadas."],["Carpintería","Pérgolas, cúpulas y estructuras de madera."],["Reformas","Trabajos completos de principio a fin."]],
    recent: "Proyectos", photos: "fotos", back: "← Todos los proyectos",
    c_title: "Hablemos de tu obra",
    c_text: "Envía un mensaje o llama. Trabajamos en toda Tenerife.",
    phone: "Teléfono", area: "Zona", area_v: "Toda Tenerife", address: "Dirección", map: "Abrir en Google Maps",
    foot: "Construcción en Tenerife"
  },
  en: {
    home: "Home", gallery: "Gallery", contact: "Contact",
    tag: "Construction and renovation in Tenerife",
    lead: "Concrete, masonry, plastering, painting and carpentry. We work all over the island.",
    wa: "Message us on WhatsApp", call: "Call", wa_msg: "Hello Altum, I would like to ask for a quote.", see: "See our work",
    services: "Services",
    svc: [["Concrete","Foundations, slabs, walls and tanks."],["Masonry","Block and stone walls."],["Plastering","Interior and exterior render."],["Painting","Interiors and façades."],["Carpentry","Pergolas, domes and timber frames."],["Renovation","Complete jobs from start to finish."]],
    recent: "Projects", photos: "photos", back: "← All projects",
    c_title: "Let's talk about your project",
    c_text: "Send a message or call. We work all over Tenerife.",
    phone: "Phone", area: "Area", area_v: "All of Tenerife", address: "Address", map: "Open in Google Maps",
    foot: "Construction in Tenerife"
  },
  bg: {
    home: "Начало", gallery: "Галерия", contact: "Контакти",
    tag: "Строителство и ремонти в Тенерифе",
    lead: "Бетон, зидария, мазилка, боя и дърводелство. Работим на целия остров.",
    wa: "Пишете ни в WhatsApp", call: "Обадете се", wa_msg: "Здравейте, Altum! Бих искал оферта.", see: "Вижте проектите",
    services: "Услуги",
    svc: [["Бетон","Основи, плочи, стени и резервоари."],["Зидария","Стени от блокчета и камък."],["Мазилка","Вътрешни и външни мазилки."],["Боя","Интериор и фасади."],["Дърводелство","Перголи, куполи и дървени конструкции."],["Ремонти","Цялостни ремонти от начало до край."]],
    recent: "Проекти", photos: "снимки", back: "← Всички проекти",
    c_title: "Да поговорим за вашия обект",
    c_text: "Пишете или се обадете. Работим на цялото Тенерифе.",
    phone: "Телефон", area: "Район", area_v: "Цялото Тенерифе", address: "Адрес", map: "Отвори в Google Maps",
    foot: "Строителство в Тенерифе"
  }
};
