const carriers = [
  { h: { tr: "Denizyolu", en: "Ocean", zh: "海运" }, items: [
    ["MSC", "https://www.msc.com/en/track-a-shipment"],
    ["Maersk", "https://www.maersk.com/tracking/"],
    ["CMA CGM", "https://www.cma-cgm.com/ebusiness/tracking"],
    ["Hapag-Lloyd", "https://www.hapag-lloyd.com/en/online-business/track/track-by-booking-solution.html"],
    ["COSCO Shipping", "https://elines.coscoshipping.com/ebusiness/cargoTracking"],
    ["ONE", "https://ecomm.one-line.com/one-ecom/manage-shipment/cargo-tracking"],
    ["Evergreen", "https://www.shipmentlink.com/servlet/TDB1_CargoTracking.do"],
    ["OOCL", "https://www.oocl.com/eng/ourservices/eservices/cargotracking/Pages/cargotracking.aspx"],
    ["ZIM", "https://www.zim.com/tools/track-a-shipment"],
    ["Yang Ming", "https://www.yangming.com/e-service/Track_Trace/track_trace_cargo_tracking.aspx"],
    ["HMM", "https://www.hmm21.com/e-service/general/trackNTrace/TrackNTrace.do"],
    ["Arkas Line", "https://arkasline.com.tr/en/online-tracking/"]
  ]},
  { h: { tr: "Havayolu", en: "Air", zh: "空运" }, items: [
    ["Turkish Cargo", "https://www.turkishcargo.com/en/online-services/shipment-tracking"],
    ["Lufthansa Cargo", "https://lufthansa-cargo.com/eservices/etracking"],
    ["Qatar Airways Cargo", "https://www.qrcargo.com/s/track-your-shipment"],
    ["Emirates SkyCargo", "https://www.skycargo.com/shipping-services/track-shipments"],
    ["Air France KLM Cargo", "https://www.afklcargo.com/mycargo/shipment/detail"],
    ["Etihad Cargo", "https://www.etihadcargo.com/en/track-and-trace"]
  ]},
  { h: { tr: "Uluslararası Kargo", en: "International parcels", zh: "国际快递" }, items: [
    ["DHL", "https://www.dhl.com/tr-tr/home/tracking.html"],
    ["UPS", "https://www.ups.com/track"],
    ["FedEx", "https://www.fedex.com/tr-tr/tracking.html"]
  ]}
];

const modes = [
  ["domestic", "Yurt İçi Karayolu Komple (FTL)", "Türkiye geneli komple araç", "Full domestic truck", "Full truck across Türkiye", "国内整车", "土耳其境内整车"],
  ["domestic", "Yurt İçi Karayolu Parsiyel (LTL)", "Türkiye geneli parsiyel yük", "Domestic groupage", "Groupage across Türkiye", "国内拼车", "土耳其境内拼车"],
  ["international", "Uluslararası Karayolu Komple (FTL)", "İthalat ve ihracat", "International full truck", "Import and export", "国际整车", "进口与出口"],
  ["international", "Uluslararası Karayolu Parsiyel (LTL)", "İthalat ve ihracat parsiyel yük", "International groupage", "Import and export groupage", "国际拼车", "进出口拼车"],
  ["international", "Denizyolu Komple Konteyner (FCL)", "Standart ve özel konteyner", "Full container", "Standard and special equipment", "整箱", "标准箱与特种箱"],
  ["international", "Denizyolu Parsiyel Konteyner (LCL)", "Parsiyel denizyolu taşımacılığı", "Less than container", "Groupage by sea", "拼箱", "海运拼箱"],
  ["international", "Havayolu Taşımacılığı", "Acil ve zaman hassasiyetli yükler", "Air freight", "Urgent and time-sensitive cargo", "空运", "紧急及有时效的货物"],
  ["international", "Demiryolu Taşımacılığı", "Uluslararası demiryolu", "Rail freight", "International rail", "铁路", "国际铁路"],
  ["domestic", "Konteyner İç Nakliye", "Liman, antrepo ve fabrika", "Inland container haulage", "Port, warehouse and plant", "集装箱内陆运输", "港口、仓库与工厂"],
  ["both", "Ekspres Minivan Taşımacılığı", "Yurt içi ve uluslararası acil yükler", "Express van", "Domestic and international urgent cargo", "快递面包车", "国内外紧急货物"],
  ["international", "Proje ve Ağır Yük Taşımacılığı", "Gabari dışı ve özel ekipman", "Project and heavy cargo", "Out-of-gauge and special equipment", "项目与重货", "超限与专用设备"],
  ["international", "Transit Taşımacılık", "Uluslararası transit yükler", "Transit", "International transit cargo", "过境运输", "国际过境货物"],
  ["both", "Kurye ve Kargo Taşımacılığı", "Yurt içi ve uluslararası kargo", "Courier and parcels", "Domestic and international parcels", "快递与包裹", "国内外包裹"],
  ["international", "Intermodal Taşımacılık", "Entegre taşıma alternatifleri", "Intermodal", "Combined transport options", "多式联运", "组合运输方案"],
  ["international", "Tersane ve Gemi Lojistiği", "Gemi ekipmanları ve yedek parçalar", "Shipyard and vessel logistics", "Ship equipment and spare parts", "船厂与船舶物流", "船舶设备与备件"],
  ["both", "Depolama ve Antrepo Hizmetleri", "Depolama ve elleçleme organizasyonu", "Storage and bonded warehouse", "Storage and handling arrangements", "仓储与保税仓", "仓储与装卸安排"]
];

function tx(id, tr, en, zh) {
  return id === "en" ? en : id === "zh" ? zh : tr;
}

function postBase(p) {
  return { table: [], tableHead: [], calc: "", calcTitle: "", calcL: "", calcW: "", calcH: "", calcOut: "", calcNote: "", ...p };
}

export function tabs(id) {
  const t = (tr, en, zh) => tx(id, tr, en, zh);
  return {
    servicesPage: {
      title: t("Lojistik Hizmetleri | TBG Logistics", "Logistics services | TBG Logistics", "物流服务 | TBG Logistics"),
      description: t(
        "Karayolu, denizyolu, havayolu, demiryolu, kargo, intermodal, proje, tersane, depolama ve gümrük süreçleri koordinasyonu.",
        "Road, ocean, air, rail, parcels, intermodal, project, shipyard, storage and customs coordination.",
        "公路、海运、空运、铁路、包裹、多式联运、项目、船厂、仓储与报关协调。"
      ),
      kicker: t("Hizmetler", "Services", "服务"),
      h1: t("Tüm Hizmetler", "All services", "全部服务"),
      lede: t(
        "Karayolu, denizyolu, havayolu, demiryolu, kargo, intermodal, proje, tersane, depolama ve gümrük koordinasyonu.",
        "Road, ocean, air, rail, parcels, intermodal, project, shipyard, storage and customs coordination.",
        "公路、海运、空运、铁路、包裹、多式联运、项目、船厂、仓储与报关协调。"
      )
    },
    services: serviceList(t),
    sectors: sectorPage(t),
    lanesPage: {
      title: t("Taşıma Ağı | TBG Logistics", "Transport network | TBG Logistics", "运输网络 | TBG Logistics"),
      description: t(
        "Türkiye yurt içi, Avrupa, Balkanlar, İskandinavya, Orta Doğu, Kafkasya ve Orta Asya, Uzak Doğu, Afrika ve Amerika.",
        "Domestic Türkiye, Europe, the Balkans, Scandinavia, the Middle East, the Caucasus and Central Asia, the Far East, Africa and the Americas.",
        "土耳其国内、欧洲、巴尔干、斯堪的纳维亚、中东、高加索与中亚、远东、非洲与美洲。"
      ),
      crumb: t("Hatlar", "Lanes", "航线"),
      kicker: t("TAŞIMA AĞIMIZ", "OUR TRANSPORT NETWORK", "我们的运输网络"),
      h1: t("Türkiye’den Dünyaya Uzanan Lojistik Ağımız.", "A logistics network from Türkiye to the world.", "从土耳其通往世界的物流网络。"),
      lede: t(
        "Yurt içi ve uluslararası taşıma ağımızla Avrupa, Asya, Orta Doğu, Afrika ve Amerika başta olmak üzere farklı coğrafyalardaki lojistik ihtiyaçlarınıza çözüm sunuyoruz.",
        "With our domestic and international network we arrange logistics for Europe, Asia, the Middle East, Africa and the Americas, among other regions.",
        "通过国内与国际运输网络，为欧洲、亚洲、中东、非洲和美洲等地区的物流需求提供方案。"
      )
    },
    lanes: laneList(t),
    posts: postList(t),
    blog: {
      title: t("Lojistik ve Dış Ticaret Rehberi | TBG Logistics", "Logistics and trade guide | TBG Logistics", "物流与外贸指南 | TBG Logistics"),
      description: t(
        "FCL, LCL, FTL, LTL, Incoterms, demuraj, belgeler, konteyner, araç tipleri, hacimsel ağırlık, ADR, IMDG ve navlun notları.",
        "Notes on FCL, LCL, FTL, LTL, Incoterms, demurrage, documents, containers, vehicles, volumetric weight, ADR, IMDG and freight.",
        "关于整箱、拼箱、整车、拼车、Incoterms、滞箱、单证、集装箱、车型、体积重量、ADR、IMDG 与运费的说明。"
      ),
      kicker: t("REHBER", "GUIDE", "指南"),
      h1: t("Lojistik ve Dış Ticaret Rehberi", "Logistics and foreign trade guide", "物流与外贸指南"),
      lede: t(
        "Taşımacılık, dış ticaret, gümrük süreçleri ve lojistik operasyonlarına ilişkin güncel bilgiler, sektörel içerikler ve yol gösterici rehberlerle ticari süreçlerinize değer katıyoruz.",
        "Notes on transport, foreign trade, customs processes and logistics operations, written as a practical guide for commercial work.",
        "围绕运输、外贸、报关流程和物流操作的实用说明，供商业流程参考。"
      )
    },
    quote: quotePage(t),
    track: trackPage(t)
  };
}

function serviceList(t) {
  const rows = [
    ["karayolu.html", "kara", "img-road", "road.jpg",
      t("Karayolu", "Road", "公路"),
      t("Karayolu Taşımacılığı", "Road freight", "公路运输"),
      t("Yurt içi ve uluslararası komple, parsiyel ve ekspres karayolu taşımacılığı çözümleri.", "Domestic and international full-truck, groupage and express road freight.", "国内与国际整车、拼车和快递公路运输。"),
      t("KARAYOLU TAŞIMACILIĞI", "ROAD FREIGHT", "公路运输"),
      t("Sınırları Aşan Güvenilir Karayolu Taşımacılığı", "Reliable road freight across borders", "跨越边境的可靠公路运输"),
      t("Yurt içi ve uluslararası gönderileriniz için hızlı, güvenilir ve ihtiyaca özel karayolu taşımacılığı çözümleri.", "Road freight arranged for the cargo, the timing and the route, in Türkiye and abroad.", "按货物、时效和路线安排的国内与国际公路运输。"),
      [t("TBG Lojistik olarak Yalova merkezli operasyonlarımızla yurt içi ve uluslararası karayolu taşımacılığında komple, parsiyel ve ekspres çözümler sunuyoruz.", "From the Yalova desk we arrange domestic and international road freight as a full truck, groupage or an express movement.", "我们以亚洛瓦为操作中心，安排国内与国际的整车、拼车和快递公路运输。"),
       t("Yükünüzün niteliğine, teslimat süresine ve güzergâh koşullarına göre uygun araç ve ekipman planlaması yapıyor; yüklemeden teslimata kadar süreci iş ortaklarımızla birlikte yönetiyoruz. Sevkiyat boyunca düzenli bilgilendirme sağlıyoruz.", "The vehicle and equipment follow the cargo, the delivery time and the route. Partners handle the movement from loading to delivery, and we keep you informed while it is moving.", "车辆和设备按货物、交期和路线安排。从装货到交付由合作方执行，运输过程中会持续告知进展。")],
      [t("Yurt içi karayolu taşımacılığı", "Domestic road freight", "国内公路运输"), t("Uluslararası karayolu taşımacılığı", "International road freight", "国际公路运输"), t("Komple araç taşımacılığı (FTL)", "Full truck (FTL)", "整车（FTL）"), t("Parsiyel taşımacılık (LTL)", "Groupage (LTL)", "拼车（LTL）"), t("Minivan ve ekspres taşımacılık", "Van and express", "面包车与快递"), t("Açık kasa ve özel ekipmanlı araç taşımacılığı", "Open trucks and special equipment", "平板车与专用设备"), t("ADR kapsamındaki yükler", "Cargo within ADR", "ADR 范围内的货物"), t("Liman ve antrepo bağlantılı iç nakliye", "Inland haulage to ports and warehouses", "连接港口与仓库的内陆运输"), t("Kapıdan kapıya teslimat", "Door to door", "门到门")]
    ],
    ["denizyolu.html", "deniz", "img-sea", "sea.jpg",
      t("Denizyolu", "Ocean", "海运"),
      t("Denizyolu Taşımacılığı", "Ocean freight", "海运"),
      t("FCL ve LCL konteyner taşımacılığı ile uluslararası denizyolu lojistik çözümleri.", "FCL and LCL container freight for international ocean logistics.", "整箱与拼箱的国际海运。"),
      t("DENİZYOLU TAŞIMACILIĞI", "OCEAN FREIGHT", "海运"),
      t("Dünya Limanlarına Açılan Lojistik Köprünüz", "A logistics bridge to ports worldwide", "通往世界港口的物流桥梁"),
      t("Uluslararası ticaretiniz için ekonomik, güvenilir ve esnek denizyolu taşımacılığı çözümleri.", "Ocean freight arranged for cost, reliability and the way the cargo needs to move.", "按成本、可靠性和货物需要安排的海运。"),
      [t("Armatörler ve acente ağı üzerinden FCL, LCL ve özel ekipman seçeneklerini yükünüzün niteliğine göre planlıyoruz.", "Through carriers and the agency network we plan FCL, LCL and special equipment around the cargo.", "通过船公司和代理网络，按货物安排整箱、拼箱和特种设备。"),
       t("Yalova ve Marmara liman bağlantısıyla konteyner teslimatı, iç nakliye ve liman operasyonlarını aynı dosyada takip ediyoruz.", "With the Yalova desk close to the Marmara ports, container delivery, inland haulage and port work stay on the same file.", "亚洛瓦操作台靠近马尔马拉港口，集装箱交付、内陆运输和港口操作记在同一份文件上。")],
      [t("İthalat ve ihracat taşımacılığı", "Import and export", "进口与出口"), t("Komple konteyner (FCL)", "Full container (FCL)", "整箱（FCL）"), t("Parsiyel konteyner (LCL)", "Less than container (LCL)", "拼箱（LCL）"), t("20 GP, 40 GP, 40 HC", "20 GP, 40 GP, 40 HC", "20 GP、40 GP、40 HC"), t("Reefer, Open Top, Flat Rack", "Reefer, open top, flat rack", "冷藏箱、开顶箱、框架箱"), t("Limandan limana ve kapıdan kapıya", "Port to port and door to door", "港到港与门到门"), t("Konteyner iç nakliye", "Inland container haulage", "集装箱内陆运输"), t("Konşimento ve taşıma belgeleri", "Bill of lading and transport documents", "提单与运输单证"), t("Free time ve konteyner süreçleri", "Free time and container handling", "免费用箱期与集装箱流程")]
    ],
    ["havayolu.html", "hava", "img-air", "air.jpg",
      t("Havayolu", "Air", "空运"),
      t("Havayolu Taşımacılığı", "Air freight", "空运"),
      t("Zaman hassasiyeti bulunan gönderiler için hızlı ve güvenilir havayolu taşımacılığı.", "Air freight for cargo that has to move on a short clock.", "为有时效要求的货物安排空运。"),
      t("HAVAYOLU TAŞIMACILIĞI", "AIR FREIGHT", "空运"),
      t("Zamanın Kritik Olduğu Her Noktada Yanınızdayız", "There when the clock matters", "时间关键时，我们在场"),
      t("Acil ve zaman hassasiyeti bulunan gönderileriniz için hızlı ve güvenilir havayolu taşımacılığı.", "Air freight for urgent and time-sensitive shipments.", "为紧急和有时效的货物安排空运。"),
      [t("Havayolları ve acenteler üzerinden, yükün cinsine, süreye ve bütçeye göre uçuş seçiyoruz.", "With airlines and agents we match the flight to the cargo, the time and the budget.", "通过航空公司与代理，按货物、时间和预算选择航班。"),
       t("Rezervasyon, belgeler, aktarma ve teslimat aynı planın içindedir.", "Booking, documents, transfer and delivery sit in the same plan.", "订舱、单证、转运和交付写在同一份计划里。")],
      [t("İthalat ve ihracat", "Import and export", "进口与出口"), t("Ekspres ve acil gönderiler", "Express and urgent shipments", "快递与紧急货物"), t("Endüstriyel ürün ve yedek parça", "Industrial goods and spare parts", "工业品与备件"), t("Gemi ve tersane ekipmanları", "Ship and shipyard equipment", "船舶与船厂设备"), t("Havalimanından havalimanına", "Airport to airport", "机场到机场"), t("Kapıdan kapıya", "Door to door", "门到门"), t("Hava konşimentosu (AWB)", "Air waybill (AWB)", "空运单（AWB）"), t("Özel nitelikli yükler", "Cargo with special conditions", "有特殊要求的货物")]
    ],
    ["demiryolu.html", "demir", "img-rail", "rail.jpg",
      t("Demiryolu", "Rail", "铁路"),
      t("Demiryolu Taşımacılığı", "Rail freight", "铁路运输"),
      t("Uluslararası gönderiler için ekonomik ve sürdürülebilir demiryolu taşıma alternatifleri.", "Rail as an economical alternative for international cargo.", "为国际货物提供更经济的铁路运输选择。"),
      t("DEMİRYOLU TAŞIMACILIĞI", "RAIL FREIGHT", "铁路运输"),
      t("Ekonomik ve Sürdürülebilir Taşıma Alternatifleri", "An economical alternative for longer hauls", "更经济的长途运输选择"),
      t("Uzun mesafeli gönderileriniz için maliyet ve çevresel verimlilik odaklı demiryolu taşımacılığı çözümleri.", "Rail freight planned around cost and the efficiency of a long route.", "按成本和长途效率安排的铁路运输。"),
      [t("Demiryolunu, iş ortakları üzerinden karayolu bağlantısıyla birlikte bir taşıma alternatifi olarak planlıyoruz.", "We plan rail with partners, together with the road connections at each end.", "铁路与两端公路衔接一起由合作方安排。"),
       t("Amaç; maliyet, kapasite ve güzergâh verimliliğini yükünüze göre karşılaştırmaktır.", "The comparison is cost, capacity and how well the route fits the cargo.", "比较的是成本、运力和路线是否适合这票货。")],
      [t("Uluslararası demiryolu", "International rail", "国际铁路"), t("Demiryolu konteyner taşımacılığı", "Rail container freight", "铁路集装箱"), t("Karayolu ve demiryolu bağlantılı taşıma", "Road and rail connections", "公铁衔接"), t("Terminal ve aktarma", "Terminals and transfer", "场站与换装"), t("İlk ve son kilometre", "First and last mile", "首末公里"), t("Güzergâh ve maliyet optimizasyonu", "Route and cost comparison", "路线与成本比较")]
    ],
    ["kargo.html", "kargo", "img-air", "air.jpg",
      t("Kargo", "Parcels", "包裹"),
      t("Kargo Taşımacılığı", "Parcel freight", "包裹运输"),
      t("Yurt içi ve uluslararası küçük hacimli gönderiler için hızlı ve esnek kargo çözümleri.", "Parcel options for smaller domestic and international shipments.", "为较小的国内与国际货物提供包裹方案。"),
      t("KARGO TAŞIMACILIĞI", "PARCEL FREIGHT", "包裹运输"),
      t("Küçük Gönderiler, Büyük Hassasiyet", "Small shipments, careful handling", "小件货物，同样仔细"),
      t("Yurt içi ve uluslararası kargo gönderileriniz için hızlı, güvenilir ve esnek teslimat çözümleri.", "Delivery options for domestic and international parcels.", "国内与国际包裹的交付方案。"),
      [t("Numune, ticari ürün, doküman, endüstriyel ekipman ve yedek parça gibi küçük veya zamanı dar gönderiler için kargo iş ortaklarıyla çalışıyoruz.", "For samples, commercial goods, documents, industrial equipment and spare parts we work with parcel partners.", "样品、商品、文件、工业设备和备件，通过包裹合作方安排。"),
       t("Alımdan alıcıya teslimata kadar süreci takip eder, gönderi durumunu paylaşırız.", "We follow the shipment from pickup to the consignee and share the status.", "从取件到收货人，我们跟进并告知状态。")],
      [t("Yurt içi kargo", "Domestic parcels", "国内包裹"), t("Uluslararası kargo", "International parcels", "国际包裹"), t("Ekspres kargo", "Express parcels", "快递"), t("Numune ve doküman", "Samples and documents", "样品与文件"), t("Endüstriyel yedek parça", "Industrial spare parts", "工业备件"), t("Kapıdan kapıya", "Door to door", "门到门"), t("Gönderi takibi ve müşteri bilgilendirmesi", "Tracking and status updates", "查询与进度通知")]
    ],
    ["intermodal.html", "intermodal", "img-rail", "rail.jpg",
      t("İntermodal", "Intermodal", "多式联运"),
      t("İntermodal Taşımacılık", "Intermodal freight", "多式联运"),
      t("Farklı taşıma modlarını bir araya getiren, maliyet ve operasyon verimliliği odaklı çözümler.", "Combining modes to balance cost and the way the operation runs.", "把不同运输方式组合起来，兼顾成本与操作。"),
      t("İNTERMODAL TAŞIMACILIK", "INTERMODAL", "多式联运"),
      t("Farklı Taşıma Modları, Tek Entegre", "Different modes, one plan", "不同方式，一份计划"),
      t("Taşıma modlarını bir araya getirerek maliyet ve operasyonel verimlilik sağlayan lojistik çözümleri.", "Logistics that puts modes together so cost and the operation work as one plan.", "把运输方式组合起来，让成本和操作落在同一份计划里。"),
      [t("Aynı taşıma birimi karayolu, denizyolu ve demiryolu arasında aktarılabilir.", "The same transport unit can move between road, ocean and rail.", "同一运输单元可以在公路、海运和铁路之间衔接。"),
       t("Aktarma, terminal ve teslimat iş ortaklarıyla planlanır.", "Transfer, the terminal and delivery are planned with partners.", "换装、场站和交付与合作方一起安排。")],
      [t("Karayolu–demiryolu", "Road and rail", "公路与铁路"), t("Karayolu–denizyolu", "Road and ocean", "公路与海运"), t("İntermodal konteyner", "Intermodal container", "多式联运集装箱"), t("Terminal ve aktarma", "Terminal and transfer", "场站与换装"), t("Kapıdan kapıya", "Door to door", "门到门"), t("Alternatif güzergâh", "Alternative routes", "备选路线"), t("Maliyet ve transit süre optimizasyonu", "Cost and transit comparison", "成本与时效比较")]
    ],
    ["proje-kargo.html", "proje", "img-project", "project.jpg",
      t("Proje", "Project", "项目货"),
      t("Proje ve Ağır Yük Taşımacılığı", "Project and heavy cargo", "项目与重货运输"),
      t("Gabari dışı yükler, ağır ekipmanlar ve özel taşıma gerektiren projeler için profesyonel lojistik organizasyonu.", "Arrangements for out-of-gauge cargo, heavy equipment and projects that need special transport.", "为超限货物、重型设备和需要特殊运输的项目做安排。"),
      t("PROJE VE AĞIR YÜK TAŞIMACILIĞI", "PROJECT AND HEAVY CARGO", "项目与重货运输"),
      t("Büyük Yükler İçin Güçlü Lojistik Çözümleri", "Logistics for cargo that does not fit a standard move", "为非标准货物安排物流"),
      t("Standart dışı ölçülere ve özel taşıma gereksinimlerine sahip yükleriniz için profesyonel proje lojistiği.", "Project logistics for cargo with non-standard dimensions or special handling needs.", "为尺寸或装卸有特殊要求的货物安排项目物流。"),
      [t("Ağırlık, ölçü, güzergâh ve teslim koşullarına göre uygun araç ve ekipmanı belirliyoruz.", "The vehicle and equipment follow the weight, the size, the route and the delivery conditions.", "车辆和设备按重量、尺寸、路线和交付条件确定。"),
       t("Yükleme, elleçleme, güzergâh, izin ve teslimat uzman iş ortaklarıyla yürür.", "Loading, handling, the route, permits and delivery run with specialist partners.", "装货、装卸、路线、许可和交付由专业合作方执行。")],
      [t("Ağır yük", "Heavy cargo", "重货"), t("Gabari dışı yük", "Out-of-gauge cargo", "超限货物"), t("Lowbed", "Lowbed", "低平板"), t("Endüstriyel makine ve ekipman", "Industrial machinery and equipment", "工业机械与设备"), t("Fabrika ve tesis ekipmanları", "Plant and facility equipment", "工厂与设施设备"), t("Özel konteyner ve ekipman", "Special containers and equipment", "特种集装箱与设备"), t("Güzergâh ve taşıma izinleri", "Route and transport permits", "路线与运输许可"), t("Refakat ve eskort", "Escort", "护送"), t("Vinç ve özel elleçleme", "Crane and special handling", "吊装与特殊装卸")]
    ],
    ["tersane-gemi.html", "tersane", "img-port", "port.jpg",
      t("Tersane", "Shipyard", "船厂"),
      t("Tersane ve Gemi Lojistiği", "Shipyard and vessel logistics", "船厂与船舶物流"),
      t("Gemi ekipmanları, yedek parçalar, tersane teslimatları ve gemiye doğrudan teslimat organizasyonları.", "Ship equipment, spare parts, yard deliveries and delivery to the vessel.", "船舶设备、备件、船厂交付和送船。"),
      t("TERSANE VE GEMİ LOJİSTİĞİ", "SHIPYARD AND VESSEL LOGISTICS", "船厂与船舶物流"),
      t("Denizcilik Sektörünün Güvenilir Lojistik Çözüm Ortağı", "A logistics partner for the maritime sector", "海事行业的物流伙伴"),
      t("Tersaneler, gemi işletmeleri ve denizcilik sektörü için ihtiyaca özel lojistik çözümleri.", "Logistics arranged for shipyards, vessel operators and the maritime sector.", "为船厂、船舶经营人和海事行业安排物流。"),
      [t("Yalova önemli bir gemi inşa merkezidir. Yeni inşa, bakım, onarım ve modernizasyon projelerinde ekipman, makine, yedek parça ve sarf malzemesini yurt içi ve yurt dışından organize ederiz.", "Yalova is an important shipbuilding centre. For newbuild, maintenance, repair and modernisation we arrange equipment, machinery, spare parts and consumables from Türkiye and abroad.", "亚洛瓦是重要的造船中心。新造船、维护、修理和改装项目中，设备、机械、备件和消耗品可从国内或国外安排。"),
       t("Zaman hassasiyeti ve proje takvimi, taşıma seçiminin parçasıdır. TBG bir tersane veya armatör değildir; taşımayı ve teslimatı koordine eder.", "Timing and the project calendar are part of the choice. TBG is not a shipyard and does not operate a fleet; we coordinate the transport and the delivery.", "时间和项目日程是选择的一部分。TBG 不是船厂，也不经营船队；我们协调运输和交付。")],
      [t("Tersane ve gemi ekipmanları", "Shipyard and ship equipment", "船厂与船舶设备"), t("Gemi yedek parçaları", "Ship spare parts", "船舶备件"), t("Gemi inşa ve bakım projeleri", "Newbuild and maintenance projects", "新造船与维修项目"), t("Acil gemi yedek parça", "Urgent ship spares", "紧急船舶备件"), t("Liman ve tersane teslimatları", "Port and yard deliveries", "港口与船厂交付"), t("Gemiye doğrudan teslimat", "Delivery to the vessel", "送船"), t("Gemi kumanya ve sarf malzemeleri", "Ship stores and consumables", "船舶伙食与消耗品"), t("Ağır ve gabari dışı gemi ekipmanları", "Heavy and out-of-gauge ship equipment", "重型与超限船舶设备"), t("İthalat, ihracat ve transit koordinasyonu", "Import, export and transit coordination", "进口、出口与过境协调")]
    ],
    ["depolama.html", "depo", "img-wh", "warehouse.jpg",
      t("Depolama", "Storage", "仓储"),
      t("Depolama ve Antrepo Hizmetleri", "Storage and bonded warehouse", "仓储与保税仓"),
      t("İhtiyaçlara uygun depolama, antrepo, elleçleme ve yük aktarma organizasyonları.", "Storage, bonded warehousing, handling and transfer arranged to the job.", "按需求安排仓储、保税仓、装卸和换装。"),
      t("DEPOLAMA VE ANTREPO HİZMETLERİ", "STORAGE AND BONDED WAREHOUSE", "仓储与保税仓"),
      t("Lojistik Süreçlerinize Esneklik Kazandırıyoruz", "Storage that fits the operation", "让物流过程更灵活的仓储"),
      t("Yükleriniz için ihtiyaca uygun depolama, antrepo ve elleçleme organizasyonları.", "Storage, bonded warehouse and handling arranged around the cargo.", "按货物安排仓储、保税仓和装卸。"),
      [t("Depolama ve antrepo, iş ortakları üzerinden yükün cinsine, süreye ve operasyon ihtiyacına göre organize edilir. TBG’nin kendine ait bir antreposu olduğunu söylemiyoruz.", "Storage and bonded warehousing are arranged with partners, matched to the cargo, the duration and the operation. We do not claim that TBG owns a warehouse.", "仓储和保税仓通过合作方安排，并匹配货物、存放时间和操作需要。我们不声称 TBG 自有仓库。"),
       t("Liman, depo, antrepo ve teslimat aynı dosyada bağlanır.", "The port, the warehouse and the delivery stay on the same file.", "港口、仓库和交付记在同一份文件上。")],
      [t("Gümrüklü antrepo organizasyonu", "Bonded warehouse arrangements", "保税仓安排"), t("Gümrüksüz depolama organizasyonu", "Non-bonded storage arrangements", "非保税仓储安排"), t("Kısa ve uzun süreli depolama", "Short and longer storage", "短期与长期存放"), t("Yükleme ve boşaltma", "Loading and unloading", "装货与卸货"), t("Elleçleme ve yük aktarma", "Handling and transfer", "装卸与换装"), t("Konsolidasyon ve dekonsolidasyon", "Consolidation and deconsolidation", "集货与分拨"), t("Konteyner boşaltma ve yükleme", "Container unpacking and loading", "拆箱与装箱"), t("Depo ve antrepo bağlantılı iç nakliye", "Inland haulage linked to the warehouse", "衔接仓库的内陆运输")]
    ],
    ["gumruk.html", "gumruk", "img-docs", "docs.jpg",
      t("Gümrük", "Customs", "报关"),
      t("Gümrük Süreçleri Koordinasyonu", "Customs coordination", "报关流程协调"),
      t("İthalat, ihracat ve transit işlemlerinde yetkili iş ortaklarıyla gümrük süreçlerinin koordinasyonu.", "Coordination of import, export and transit customs work with licensed partners.", "与持证合作方协调进口、出口和过境报关。"),
      t("GÜMRÜK SÜREÇLERİ KOORDİNASYONU", "CUSTOMS COORDINATION", "报关流程协调"),
      t("Uluslararası Ticaretinizde Güvenilir Süreç Yönetimi", "Keeping the customs process aligned with the transport", "让报关与运输对齐"),
      t("İthalat, ihracat ve transit operasyonlarınız için koordineli ve çözüm odaklı gümrük süreçleri yönetimi.", "Coordination for import, export and transit, aimed at keeping the file moving.", "为进口、出口和过境做协调，让文件继续往前走。"),
      [t("TBG gümrük müşaviri değildir. Tescil, yetkili gümrük müşaviri iş ortaklarıyla yürür. Bizim işimiz taşıma, gümrük ve teslimatı aynı dosyada hizalamaktır.", "TBG is not a customs broker. Entry is handled by licensed broker partners. Our work is to keep transport, customs and delivery aligned on one file.", "TBG 不是报关行。申报由持证报关合作方办理。我们的工作是让运输、报关和交付在同一份文件上对齐。"),
       t("Amaç, gecikmeyi ve gereksiz ek maliyeti azaltmaktır. Uygunluk ve tarife yorumu müşavirin alanındadır.", "The aim is to reduce delay and avoidable extra cost. Classification and the tariff reading belong to the broker.", "目的是减少延误和可避免的额外费用。归类和税则解释属于报关行。")],
      [t("İthalat", "Import", "进口"), t("İhracat", "Export", "出口"), t("Transit", "Transit", "过境"), t("Gümrük evraklarının operasyonel takibi", "Operational follow-up of customs documents", "报关单证的操作跟进"), t("A.TR, EUR.1 ve menşe belgeleri süreçlerinin koordinasyonu", "Coordination of A.TR, EUR.1 and origin documents", "A.TR、EUR.1 与原产地证流程的协调"), t("Antrepo ve liman süreçleri", "Warehouse and port processes", "仓库与港口流程"), t("Gümrük müşavirleri ile operasyonel iletişim", "Operational contact with customs brokers", "与报关行的操作沟通"), t("Gümrükleme sonrası teslimat", "Delivery after customs clearance", "结关后的交付")]
    ]
  ];
  return rows.map((r) => ({
    file: r[0], active: r[1], img: r[2], photo: r[3], alt: r[4],
    crumb: r[5], nav: r[5], card: r[6], kicker: r[7], h1: r[8], lede: r[9],
    title: `${r[5]} | TBG Logistics`,
    description: r[6],
    paragraphs: r[10],
    points: r[11]
  }));
}

function sectorPage(t) {
  const items = [
    ["Tersane ve Denizcilik", "Shipyard and maritime", "船厂与海事", "Gemi ekipmanları, yedek parçalar, tersane projeleri ve gemiye doğrudan teslimat için özel lojistik çözümleri.", "Ship equipment, spare parts, yard projects and delivery to the vessel.", "船舶设备、备件、船厂项目和送船。"],
    ["Otomotiv ve Yan Sanayi", "Automotive and suppliers", "汽车及配套", "Otomotiv parçaları, üretim ekipmanları ve düzenli sevkiyatlar için zaman odaklı taşıma çözümleri.", "Time-focused transport for automotive parts, production equipment and regular shipments.", "为汽车零件、生产设备和定期发运安排注重时效的运输。"],
    ["Makine ve Endüstriyel Ekipman", "Machinery and industrial equipment", "机械与工业设备", "Endüstriyel makineler, üretim ekipmanları ve özel ölçülü yükler için profesyonel taşıma organizasyonları.", "Transport arrangements for industrial machinery, production equipment and non-standard sizes.", "为工业机械、生产设备和非标准尺寸货物安排运输。"],
    ["Demir, Çelik ve Metal", "Iron, steel and metal", "钢铁与金属", "Sac, profil, boru, metal hammaddeleri ve ağır sanayi ürünleri için uygun araç ve ekipman çözümleri.", "Vehicles and equipment for sheet, profile, pipe, metal raw materials and heavy industrial goods.", "为板材、型材、管材、金属原料和重工业产品匹配车辆与设备。"],
    ["Kimya ve Petrokimya", "Chemicals and petrochemicals", "化工与石化", "Kimyasal hammaddeler ve endüstriyel ürünler için yükün niteliğine ve taşıma mevzuatına uygun lojistik organizasyonları.", "Arrangements that follow the product and the transport rules for chemical raw materials and industrial goods.", "按货物性质和运输规则安排化工原料与工业品。"],
    ["Plastik ve Ambalaj", "Plastics and packaging", "塑料与包装", "Plastik hammaddeleri, granül, ambalaj malzemeleri ve mamul ürünler için esnek taşıma çözümleri.", "Flexible transport for plastic raw materials, granule, packaging materials and finished goods.", "为塑料原料、颗粒、包装材料和成品提供灵活运输。"],
    ["İnşaat ve Yapı Malzemeleri", "Construction materials", "建筑材料", "Yapı malzemeleri, inşaat ekipmanları ve şantiye teslimatlarına yönelik lojistik organizasyonları.", "Arrangements for building materials, construction equipment and site deliveries.", "为建材、施工设备和工地交付做安排。"],
    ["Enerji", "Energy", "能源", "Enerji tesisleri, elektrik üretim ekipmanları ve yenilenebilir enerji projelerine yönelik lojistik çözümleri.", "Logistics for energy plants, power-generation equipment and renewable-energy projects.", "为能源设施、发电设备和可再生能源项目安排物流。"],
    ["Tekstil ve Hazır Giyim", "Textiles and apparel", "纺织与成衣", "Tekstil hammaddeleri, kumaş ve hazır giyim ürünleri için komple, parsiyel ve ekspres taşıma alternatifleri.", "Full, groupage and express options for textile raw materials, fabric and apparel.", "为纺织原料、面料和成衣提供整车、拼车和快递选择。"],
    ["Gıda ve Tarım", "Food and agriculture", "食品与农业", "Gıda ve tarım ürünleri için ürün özelliklerine, hijyen ve sıcaklık gereksinimlerine uygun taşıma organizasyonları.", "Transport matched to the product, hygiene and temperature needs of food and agricultural goods.", "按食品和农产品的特性、卫生和温度要求安排运输。"],
    ["Elektrik ve Elektronik", "Electrical and electronics", "电气与电子", "Elektrik cihazları, elektrik ekipmanları ve hassas ürünler için güvenli ve zaman odaklı lojistik çözümleri.", "Careful, time-focused logistics for electrical devices, electrical equipment and sensitive goods.", "为电气装置、电气设备和敏感货物安排稳妥、注重时效的物流。"],
    ["Perakende ve E-Ticaret", "Retail and e-commerce", "零售与电商", "Tüketim ürünleri, ticari gönderiler, dağıtım ve kargo süreçleri için ihtiyaca özel lojistik çözümleri.", "Arrangements for consumer goods, commercial shipments, distribution and parcels.", "为消费品、商业货物、配送和包裹按需求安排物流。"]
  ];
  return {
    title: t("Sektörel Lojistik | TBG Logistics", "Sector logistics | TBG Logistics", "行业物流 | TBG Logistics"),
    description: t(
      "Tersane, otomotiv, makine, metal, kimya, plastik, inşaat, enerji, tekstil, gıda, elektrik ve perakende için lojistik.",
      "Logistics for shipyards, automotive, machinery, metal, chemicals, plastics, construction, energy, textiles, food, electrical goods and retail.",
      "面向船厂、汽车、机械、金属、化工、塑料、建筑、能源、纺织、食品、电气和零售的物流。"
    ),
    kicker: t("SEKTÖRLER", "SECTORS", "行业"),
    h1: t("Her Sektöre Özel, Güvenilir Lojistik Çözümleri.", "Reliable logistics, arranged for the sector.", "按行业安排的可靠物流。"),
    lede: t(
      "Farklı sektörlerin ihtiyaçlarını, operasyonel gereksinimlerini ve teslimat beklentilerini dikkate alarak yurt içi ve uluslararası taşımacılıkta sektöre özel lojistik çözümler sunuyoruz.",
      "We look at the sector’s needs, the operation and the delivery expectation, then arrange domestic or international transport around them.",
      "我们按行业需求、操作条件和交付期望，安排国内或国际运输。"
    ),
    items: items.map((row) => ({ h: t(row[0], row[1], row[2]), p: t(row[3], row[4], row[5]) })),
    closeH: t("Sektörünüzü Anlıyor, İhtiyaçlarınıza Özel Çözümler Sunuyoruz.", "Tell us the sector. We will look at a solution for the cargo.", "告诉我们行业，我们按货物来看方案。"),
    closeP: t(
      "Faaliyet gösterdiğiniz sektör ne olursa olsun, yurt içi ve uluslararası lojistik ihtiyaçlarınız için bizimle iletişime geçin.",
      "Whatever the sector, write to us about domestic or international logistics.",
      "无论哪个行业，国内或国际物流都可以来信。"
    ),
    closeQuote: t("Navlun Teklifi Alın", "Request a freight quote", "获取运价"),
    closeContact: t("İletişime Geçin", "Contact us", "联系我们")
  };
}

function laneList(t) {
  const rows = [
    ["hat-turkiye.html", "img-road", "road.jpg", "01 · YURT İÇİ", "01 · DOMESTIC", "01 · 国内",
      "Türkiye", "Türkiye", "土耳其",
      "Türkiye genelinde şehirler arası, liman ve antrepo bağlantılı taşımacılık.",
      "Intercity transport in Türkiye, including port and warehouse connections.",
      "土耳其境内城际运输，并衔接港口与仓库。",
      "YURT İÇİ TAŞIMACILIK", "DOMESTIC TRANSPORT", "国内运输",
      "Türkiye'nin Dört Bir Yanına Güvenilir Taşımacılık",
      "Reliable transport across Türkiye",
      "覆盖土耳其各地的可靠运输",
      "Yalova merkezli operasyonlarımızla Türkiye genelinde hızlı, güvenilir ve ihtiyaca özel lojistik çözümleri.",
      "From Yalova we arrange transport across Türkiye around the cargo and the timing.",
      "我们以亚洛瓦为中心，按货物和时效安排土耳其境内运输。",
      ["Sanayi, tesis, tersane, liman, depo ve ticari firmaların yurt içi gönderilerini planlıyoruz. Yalova’nın konumu İstanbul, Kocaeli, Bursa, Marmara ve Türkiye’nin geri kalanı için operasyon kurmaya uygundur.",
        "We plan domestic shipments for industry, plants, shipyards, ports, warehouses and commercial firms. Yalova sits well for Istanbul, Kocaeli, Bursa, the Marmara region and the rest of Türkiye.",
        "我们为工厂、设施、船厂、港口、仓库和商业企业安排国内运输。亚洛瓦的位置便于覆盖伊斯坦布尔、科贾埃利、布尔萨、马尔马拉及土耳其其他地区。"],
      ["Araç ve ekipman, yüklemeden teslimata kadar yükün ölçüsüne ve teslim koşullarına göre seçilir.",
        "The vehicle and equipment are chosen from loading to delivery around the size and the delivery conditions.",
        "从装货到交付，车辆和设备按尺寸和交付条件选择。"],
      ["Şehirler arası taşımacılık", "Komple ve parsiyel", "Minivan ve ekspres", "Liman ve antrepo bağlantılı iç nakliye", "Konteyner ve refakatli taşıma", "Fabrika, OSB ve tersane teslimatları", "Ağır yük ve özel ekipman", "Kapıdan kapıya"],
      ["Intercity transport", "Full truck and groupage", "Van and express", "Inland haulage to ports and warehouses", "Container and escorted moves", "Plant, industrial-zone and yard deliveries", "Heavy cargo and special equipment", "Door to door"],
      ["城际运输", "整车与拼车", "面包车与快递", "衔接港口和仓库的内陆运输", "集装箱与护送运输", "工厂、工业区和船厂交付", "重货与专用设备", "门到门"],
      "Yurt İçi Karayolu Komple (FTL)", "Yalova", "Kars"],
    ["hat-avrupa.html", "img-road", "road.jpg", "02 · ULUSLARARASI", "02 · INTERNATIONAL", "02 · 国际",
      "Avrupa", "Europe", "欧洲",
      "Avrupa ülkelerine yönelik ithalat, ihracat, komple ve parsiyel taşımacılık.",
      "Import and export to European countries, full truck and groupage.",
      "面向欧洲国家的进出口、整车和拼车。",
      "AVRUPA TAŞIMACILIĞI", "EUROPE", "欧洲运输",
      "Türkiye ile Avrupa Arasında Güçlü Lojistik Bağlantılar",
      "Logistics links between Türkiye and Europe",
      "土耳其与欧洲之间的物流连接",
      "Avrupa ülkelerine yönelik ithalat ve ihracat operasyonlarınız için entegre taşımacılık çözümleri.",
      "Integrated transport for import and export with European countries.",
      "为与欧洲国家的进出口安排组合运输。",
      ["Karayolu, denizyolu, havayolu ve intermodal seçeneklerini yük, süre ve bütçeye göre yazıyoruz. Almanya, Fransa, İtalya, Hollanda, Belçika, Birleşik Krallık, Avusturya, İsviçre, İspanya, Polonya ve diğer Avrupa ülkeleri bu kapsamda sorulabilir.",
        "Road, ocean, air and intermodal options are set against the cargo, the time and the budget. Germany, France, Italy, the Netherlands, Belgium, the United Kingdom, Austria, Switzerland, Spain, Poland and other European countries can be requested.",
        "公路、海运、空运和多式联运按货物、时间和预算来写。德国、法国、意大利、荷兰、比利时、英国、奥地利、瑞士、西班牙、波兰及其他欧洲国家都可以询价。"],
      ["Teklif, seçilen hatta ve teslim şekline göre kesilir.",
        "The quote is cut to the service and the delivery term you choose.",
        "报价按所选航线和交货条款切开。"],
      ["Avrupa ithalat ve ihracat", "Komple ve parsiyel karayolu", "Minivan ve ekspres", "FCL ve LCL", "Havayolu ve intermodal", "Proje ve ağır yük", "Gümrük süreçlerinin koordinasyonu", "Kapıdan kapıya"],
      ["European import and export", "Full truck and groupage", "Van and express", "FCL and LCL", "Air and intermodal", "Project and heavy cargo", "Customs coordination", "Door to door"],
      ["欧洲进出口", "整车与拼车", "面包车与快递", "整箱与拼箱", "空运与多式联运", "项目与重货", "报关协调", "门到门"],
      "Uluslararası Karayolu Komple (FTL)", "Türkiye", "Almanya"]
  ];
  const rest = moreLanes(t);
  return [...rows.map((r) => lane(t, r)), ...rest];
}

function lane(t, r) {
  return {
    file: r[0], img: r[1], photo: r[2], alt: t(r[6], r[7], r[8]),
    kicker: t(r[3], r[4], r[5]),
    pageKicker: t(r[12], r[13], r[14]),
    cardTitle: t(r[6], r[7], r[8]),
    cardText: t(r[9], r[10], r[11]),
    crumb: t(r[6], r[7], r[8]),
    title: `${t(r[6], r[7], r[8])} | TBG Logistics`,
    description: t(r[9], r[10], r[11]),
    h1: t(r[15], r[16], r[17]),
    lede: t(r[18], r[19], r[20]),
    paragraphs: [t(r[21][0], r[21][1], r[21][2]), t(r[22][0], r[22][1], r[22][2])],
    points: r[23].map((item, i) => t(item, r[24][i], r[25][i])),
    quote: { mod: r[26], yukleme: r[27], teslim: r[28] }
  };
}

function moreLanes(t) {
  const spec = [
    ["hat-balkanlar.html", "img-road", "road.jpg", "03", "Balkanlar", "Balkans", "巴尔干",
      "Balkan ülkelerine yönelik karayolu ve alternatif taşıma çözümleri.",
      "Road and alternative transport toward the Balkan countries.",
      "面向巴尔干国家的公路及其他运输。",
      "BALKANLAR TAŞIMACILIĞI", "THE BALKANS", "巴尔干运输",
      "Balkanlara Açılan Güvenilir Lojistik Köprünüz",
      "A logistics bridge toward the Balkans",
      "通往巴尔干的物流桥梁",
      "Türkiye ile Balkan ülkeleri arasında esnek, hızlı ve rekabetçi taşıma çözümleri.",
      "Flexible transport between Türkiye and the Balkan countries.",
      "土耳其与巴尔干国家之间的灵活运输。",
      "İthalat, ihracat ve transit taleplerinde Bulgaristan, Romanya, Yunanistan, Sırbistan, Arnavutluk, Kuzey Makedonya, Bosna-Hersek, Karadağ ve Kosova güzergâhları iş ortaklarıyla planlanır. Araç, güzergâh ve sınır geçişi baştan yazılır.",
      "For import, export and transit we plan Bulgaria, Romania, Greece, Serbia, Albania, North Macedonia, Bosnia and Herzegovina, Montenegro and Kosovo with partners. The vehicle, the route and the border crossing are written first.",
      "进口、出口和过境中，保加利亚、罗马尼亚、希腊、塞尔维亚、阿尔巴尼亚、北马其顿、波黑、黑山和科索沃由合作方安排。车辆、路线和过境先写清楚。",
      ["Komple ve parsiyel karayolu", "İthalat ve ihracat", "Minivan ve ekspres", "Transit", "Endüstriyel ürün ve ekipman", "Gümrük ve sınır geçiş koordinasyonu", "Kapıdan kapıya"],
      ["Full truck and groupage", "Import and export", "Van and express", "Transit", "Industrial goods and equipment", "Customs and border coordination", "Door to door"],
      ["整车与拼车", "进口与出口", "面包车与快递", "过境", "工业品与设备", "报关与边境协调", "门到门"]],
    ["hat-iskandinavya.html", "img-ship", "ship.jpg", "04", "İskandinavya", "Scandinavia", "斯堪的纳维亚",
      "Kuzey Avrupa ülkelerine yönelik ithalat ve ihracat taşıma organizasyonları.",
      "Import and export arrangements toward the Nordic countries.",
      "面向北欧国家的进出口安排。",
      "İSKANDİNAVYA TAŞIMACILIĞI", "SCANDINAVIA", "斯堪的纳维亚运输",
      "Kuzey Avrupa'ya Uzanan Lojistik Çözümler",
      "Logistics toward Northern Europe",
      "通往北欧的物流",
      "İskandinavya ve Finlandiya ile Türkiye arasındaki ticari operasyonlarınız için güvenilir taşıma alternatifleri.",
      "Transport alternatives for commercial moves between Türkiye, Scandinavia and Finland.",
      "为土耳其与斯堪的纳维亚、芬兰之间的商业运输提供选择。",
      "Norveç, İsveç, Danimarka ve Finlandiya için karayolu, denizyolu ve havayolu alternatifleri yazılır. Denizcilik, gemi inşa, endüstriyel ekipman, makine ve zamanı dar yükler özellikle sorulur.",
      "For Norway, Sweden, Denmark and Finland we set out road, ocean and air. Maritime cargo, shipbuilding, industrial equipment, machinery and time-sensitive freight are common requests.",
      "挪威、瑞典、丹麦和芬兰可以写公路、海运和空运。海事货物、造船、工业设备、机械和时效紧的货物是常见询价。",
      ["Komple ve parsiyel karayolu", "Denizyolu ve Ro-Ro", "Havayolu ve ekspres", "Gemi ekipmanları ve yedek parça", "Tersane ve proje lojistiği", "İthalat ve ihracat koordinasyonu", "Kapıdan kapıya"],
      ["Full truck and groupage", "Ocean and Ro-Ro", "Air and express", "Ship equipment and spare parts", "Shipyard and project logistics", "Import and export coordination", "Door to door"],
      ["整车与拼车", "海运与滚装", "空运与快递", "船舶设备与备件", "船厂与项目物流", "进出口协调", "门到门"]],
    ["hat-orta-dogu.html", "img-port", "port.jpg", "05", "Orta Doğu", "Middle East", "中东",
      "Orta Doğu ülkelerine yönelik kara, deniz ve hava taşımacılığı alternatifleri.",
      "Road, ocean and air alternatives toward Middle East countries.",
      "面向中东国家的公路、海运和空运选择。",
      "ORTA DOĞU TAŞIMACILIĞI", "MIDDLE EAST", "中东运输",
      "Orta Doğu Pazarlarına Entegre Lojistik Çözümleri",
      "Logistics toward Middle East markets",
      "面向中东市场的物流",
      "Türkiye ile Orta Doğu ülkeleri arasındaki ticari faaliyetleriniz için alternatif taşıma organizasyonları.",
      "Alternative transport for trade between Türkiye and Middle East countries.",
      "为土耳其与中东国家之间的贸易安排不同运输方式。",
      "Irak, Birleşik Arap Emirlikleri, Suudi Arabistan, Katar, Kuveyt, Umman, Bahreyn ve Ürdün için karayolu, denizyolu ve havayolu iş ortaklarıyla planlanır. Bölge koşulları, gümrük ve yükün niteliği teklifin parçasıdır.",
      "Iraq, the United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain and Jordan are planned with road, ocean and air partners. Regional conditions, customs and the cargo are part of the quote.",
      "伊拉克、阿联酋、沙特阿拉伯、卡塔尔、科威特、阿曼、巴林和约旦通过公路、海运和空运合作方安排。地区条件、报关和货物性质都写进报价。",
      ["Uluslararası karayolu", "FCL ve LCL", "Havayolu", "İthalat, ihracat ve transit", "Proje ve endüstriyel ekipman", "Gümrük ve sınır geçiş koordinasyonu", "Liman ve kapı teslimatı"],
      ["International road", "FCL and LCL", "Air", "Import, export and transit", "Project and industrial equipment", "Customs and border coordination", "Port and door delivery"],
      ["国际公路", "整箱与拼箱", "空运", "进口、出口与过境", "项目与工业设备", "报关与边境协调", "港口与门点交付"]],
    ["hat-kafkasya.html", "img-rail", "rail.jpg", "06", "Kafkasya ve Orta Asya", "Caucasus and Central Asia", "高加索与中亚",
      "Kafkasya ve Orta Asya ülkelerine yönelik taşıma organizasyonları.",
      "Transport arrangements toward the Caucasus and Central Asia.",
      "面向高加索与中亚国家的运输安排。",
      "KAFKASYA VE ORTA ASYA TAŞIMACILIĞI", "CAUCASUS AND CENTRAL ASIA", "高加索与中亚运输",
      "Doğuya Uzanan Ticaret Yollarında Yanınızdayız",
      "On the trade routes heading east",
      "在向东的贸易路线上",
      "Kafkasya ve Orta Asya ülkelerine yönelik esnek ve çözüm odaklı lojistik organizasyonları.",
      "Practical logistics arrangements toward the Caucasus and Central Asia.",
      "面向高加索与中亚的务实物流安排。",
      "Gürcistan, Azerbaycan, Kazakistan, Özbekistan, Türkmenistan, Kırgızistan ve Tacikistan için karayolu, demiryolu ve intermodal iş ortaklarıyla çalışılır.",
      "Georgia, Azerbaijan, Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan and Tajikistan are handled with road, rail and intermodal partners.",
      "格鲁吉亚、阿塞拜疆、哈萨克斯坦、乌兹别克斯坦、土库曼斯坦、吉尔吉斯斯坦和塔吉克斯坦通过公路、铁路和多式联运合作方安排。",
      ["Uluslararası karayolu", "Komple ve parsiyel", "Demiryolu ve intermodal", "Transit", "Makine ve endüstriyel ekipman", "Proje ve ağır yük", "Gümrük ve sınır geçiş koordinasyonu"],
      ["International road", "Full truck and groupage", "Rail and intermodal", "Transit", "Machinery and industrial equipment", "Project and heavy cargo", "Customs and border coordination"],
      ["国际公路", "整车与拼车", "铁路与多式联运", "过境", "机械与工业设备", "项目与重货", "报关与边境协调"]],
    ["hat-asya.html", "img-sea", "sea.jpg", "07", "Uzak Doğu ve Asya", "Far East and Asia", "远东与亚洲",
      "Asya’nın üretim ve ticaret merkezlerine yönelik uluslararası lojistik.",
      "International logistics toward Asia’s production and trade centres.",
      "面向亚洲生产与贸易中心的国际物流。",
      "UZAK DOĞU VE ASYA TAŞIMACILIĞI", "FAR EAST AND ASIA", "远东与亚洲运输",
      "Asya ile Türkiye Arasında Güçlü Ticaret Bağlantıları",
      "Trade links between Asia and Türkiye",
      "亚洲与土耳其之间的贸易连接",
      "Asya'nın önemli üretim ve ticaret merkezlerine yönelik uluslararası lojistik çözümleri.",
      "International logistics toward major production and trade centres in Asia.",
      "面向亚洲主要生产和贸易中心的国际物流。",
      "Çin, Japonya, Güney Kore, Hindistan, Vietnam, Tayvan, Singapur, Malezya, Tayland ve Endonezya için denizyolu, havayolu ve alternatifler iş ortaklarıyla, alımdan Türkiye’de veya yurt dışında teslimata kadar planlanır.",
      "China, Japan, South Korea, India, Vietnam, Taiwan, Singapore, Malaysia, Thailand and Indonesia are planned with partners, from pickup through delivery in Türkiye or abroad, by ocean, air or an alternative.",
      "中国、日本、韩国、印度、越南、台湾、新加坡、马来西亚、泰国和印度尼西亚，从取货到土耳其或境外交付，由合作方按海运、空运或其他方式安排。",
      ["FCL", "LCL", "Havayolu ve ekspres kargo", "Demiryolu ve intermodal", "Hammadde ve endüstriyel ürün", "Özel konteyner", "Liman ve antrepo bağlantılı iç nakliye", "İthalat ve ihracat süreçlerinin koordinasyonu"],
      ["FCL", "LCL", "Air and express parcels", "Rail and intermodal", "Raw materials and industrial goods", "Special containers", "Inland haulage via port or warehouse", "Import and export coordination"],
      ["整箱", "拼箱", "空运与快递", "铁路与多式联运", "原料与工业品", "特种集装箱", "经港口或仓库的内陆运输", "进出口协调"]],
    ["hat-afrika.html", "img-sea", "sea.jpg", "08", "Afrika", "Africa", "非洲",
      "Afrika ülkelerine yönelik ithalat, ihracat ve proje taşımacılığı.",
      "Import, export and project cargo toward African countries.",
      "面向非洲国家的进出口和项目货。",
      "AFRİKA TAŞIMACILIĞI", "AFRICA", "非洲运输",
      "Afrika Pazarlarına Açılan Lojistik Köprünüz",
      "A logistics bridge toward African markets",
      "通往非洲市场的物流桥梁",
      "Türkiye ile Afrika ülkeleri arasındaki ticari faaliyetleriniz için ihtiyaca özel taşıma çözümleri.",
      "Transport arranged for trade between Türkiye and African countries.",
      "为土耳其与非洲国家之间的贸易按需求安排运输。",
      "Mısır, Fas, Tunus, Cezayir, Libya, Nijerya, Kenya ve Güney Afrika için ağırlıklı olarak denizyolu ve havayolu kullanılır. Varış kuralları ve teslim koşulları teklife yazılır.",
      "Egypt, Morocco, Tunisia, Algeria, Libya, Nigeria, Kenya and South Africa are handled mainly by ocean and air. Destination rules and delivery conditions are written into the quote.",
      "埃及、摩洛哥、突尼斯、阿尔及利亚、利比亚、尼日利亚、肯尼亚和南非主要以海运和空运安排。目的地规则和交付条件写入报价。",
      ["FCL ve LCL", "Havayolu", "İthalat ve ihracat", "Makine ve endüstriyel ekipman", "Proje ve ağır yük", "Özel konteyner", "Liman ve teslimat süreçlerinin koordinasyonu"],
      ["FCL and LCL", "Air", "Import and export", "Machinery and industrial equipment", "Project and heavy cargo", "Special containers", "Port and delivery coordination"],
      ["整箱与拼箱", "空运", "进口与出口", "机械与工业设备", "项目与重货", "特种集装箱", "港口与交付协调"]],
    ["hat-amerika.html", "img-sea", "port.jpg", "09", "Amerika", "Americas", "美洲",
      "Kuzey ve Güney Amerika’ya yönelik denizyolu ve havayolu.",
      "Ocean and air toward North and South America.",
      "面向南北美洲的海运和空运。",
      "AMERİKA TAŞIMACILIĞI", "THE AMERICAS", "美洲运输",
      "Kıtalar Arası Ticaretiniz İçin Entegre Lojistik",
      "Integrated logistics for trade across the ocean",
      "为跨洋贸易安排的物流",
      "Kuzey ve Güney Amerika ülkelerine yönelik uluslararası taşımacılık çözümleri.",
      "International transport toward countries in North and South America.",
      "面向南北美洲国家的国际运输。",
      "ABD, Kanada, Meksika, Brezilya, Arjantin, Şili ve Kolombiya için denizyolu ve havayolu; rezervasyon, yükleme, taşıma, belgeler ve teslimat iş ortaklarıyla yürür.",
      "The United States, Canada, Mexico, Brazil, Argentina, Chile and Colombia move by ocean and air. Booking, loading, the carriage, documents and delivery run with partners.",
      "美国、加拿大、墨西哥、巴西、阿根廷、智利和哥伦比亚走海运和空运。订舱、装货、运输、单证和交付由合作方执行。",
      ["FCL", "LCL", "Havayolu ve ekspres", "İthalat ve ihracat lojistiği", "Endüstriyel ekipman", "Proje ve özel yük", "Limandan limana", "Kapıdan kapıya"],
      ["FCL", "LCL", "Air and express", "Import and export logistics", "Industrial equipment", "Project and special cargo", "Port to port", "Door to door"],
      ["整箱", "拼箱", "空运与快递", "进出口物流", "工业设备", "项目与特殊货物", "港到港", "门到门"]]
  ];
  return spec.map((s) => ({
    file: s[0], img: s[1], photo: s[2],
    kicker: t(`${s[3]} · ULUSLARARASI`, `${s[3]} · INTERNATIONAL`, `${s[3]} · 国际`),
    pageKicker: t(s[10], s[11], s[12]),
    cardTitle: t(s[4], s[5], s[6]),
    cardText: t(s[7], s[8], s[9]),
    alt: t(s[4], s[5], s[6]),
    crumb: t(s[4], s[5], s[6]),
    title: `${t(s[4], s[5], s[6])} | TBG Logistics`,
    description: t(s[7], s[8], s[9]),
    h1: t(s[13], s[14], s[15]),
    lede: t(s[16], s[17], s[18]),
    paragraphs: [t(s[19], s[20], s[21]), t("Teslim şekli ve seçilen hat, teklifte ayrıca yazılır.", "The delivery term and the chosen service are written in the quote.", "交货条款和所选服务会写在报价里。")],
    points: s[22].map((item, i) => t(item, s[23][i], s[24][i])),
    quote: { mod: "Denizyolu Komple Konteyner (FCL)", yukleme: "Türkiye", teslim: t(s[4], s[5], s[6]) }
  }));
}

function quotePage(t) {
  const opt = (tr, en, zh) => ({ v: tr, t: t(tr, en, zh) });
  return {
    title: t("Navlun Teklifi Alın | TBG Logistics", "Request a freight quote | TBG Logistics", "获取运价 | TBG Logistics"),
    description: t(
      "Taşıma türü, güzergâh ve yük bilgileriyle navlun talebi. Talep operation@tbglojistik.com adresine iletilir.",
      "A freight request with the mode, the route and the cargo. It is sent to operation@tbglojistik.com.",
      "填写运输方式、路线和货物后，询价发到 operation@tbglojistik.com。"
    ),
    crumb: t("Teklif", "Quote", "询价"),
    kicker: t("TEKLİF AL", "QUOTE", "询价"),
    h1: t("Navlun Teklifi Alın", "Request a freight quote", "获取运价"),
    lede: t(
      "Taşıma türünü, güzergâhı ve yük bilgilerini paylaşın. Talebiniz operation@tbglojistik.com adresine iletilir.",
      "Share the mode, the route and the cargo. The request is sent to operation@tbglojistik.com.",
      "请填写运输方式、路线和货物。询价会发到 operation@tbglojistik.com。"
    ),
    subject: "TBG Lojistik — Yeni teklif talebi",
    stepsLabel: t("Adımlar", "Steps", "步骤"),
    steps: [t("Taşıma Türü", "Mode", "运输方式"), t("Güzergâh", "Route", "路线"), t("Yük Bilgileri", "Cargo", "货物"), t("İletişim", "Contact", "联系")],
    modeTitle: t("Taşıma Türünü Seçiniz", "Choose the mode", "请选择运输方式"),
    errMode: t("Devam etmek için bir taşıma türü seçin.", "Choose a mode to continue.", "请选择一种运输方式。"),
    next: t("Devam Et", "Continue", "继续"),
    back: t("Geri", "Back", "返回"),
    modes: modes.map((m) => ({ scope: m[0], v: m[1], t: t(m[1], m[3], m[5]), s: t(m[2], m[4], m[6]) })),
    routeTitle: t("Güzergâh", "Route", "路线"),
    scopeDomestic: t("Yurt İçi", "Domestic", "国内"),
    scopeIntl: t("Uluslararası", "International", "国际"),
    opLabel: t("Operasyon Türü", "Operation", "业务类型"),
    ops: [opt("İthalat", "Import", "进口"), opt("İhracat", "Export", "出口"), opt("Transit", "Transit", "过境")],
    loadCountry: t("Yükleme Ülkesi", "Loading country", "装货国家"),
    loadCountryPh: t("Örn. Almanya", "e.g. Germany", "例如：德国"),
    deliverCountry: t("Teslimat Ülkesi", "Delivery country", "交货国家"),
    deliverCountryPh: t("Örn. Türkiye", "e.g. Türkiye", "例如：土耳其"),
    loadCity: t("Yükleme Şehri", "Loading city", "装货城市"),
    loadCityPh: t("Örn. Yalova", "e.g. Yalova", "例如：亚洛瓦"),
    deliverCity: t("Teslimat Şehri", "Delivery city", "交货城市"),
    deliverCityPh: t("Örn. Kars", "e.g. Kars", "例如：卡尔斯"),
    loadAddr: t("Yükleme Adresi / Posta Kodu", "Loading address / postcode", "装货地址 / 邮编"),
    loadAddrPh: t("Yükleme noktası", "Loading point", "装货地点"),
    deliverAddr: t("Teslimat Adresi / Posta Kodu", "Delivery address / postcode", "交货地址 / 邮编"),
    deliverAddrPh: t("Teslimat noktası", "Delivery point", "交货地点"),
    ready: t("Yükün Hazır Olma Tarihi", "Cargo ready date", "货物备妥日期"),
    deliverBy: t("Talep Edilen Teslim Tarihi", "Requested delivery date", "要求的交货日期"),
    inco: t("Teslim Şekli (Incoterms® 2020)", "Delivery term (Incoterms® 2020)", "交货条款（Incoterms® 2020）"),
    incoPh: t("Seçiniz", "Select", "请选择"),
    cargoTitle: t("Yük Bilgileri", "Cargo details", "货物信息"),
    goods: t("Ürün / Malzeme Tanımı", "Product / material", "产品 / 物料说明"),
    goodsPh: t("Örn. Endüstriyel makine yedek parçaları", "e.g. industrial machinery spare parts", "例如：工业机械备件"),
    gtip: t("GTİP / HS Code (Varsa)", "HS code (if available)", "HS 编码（如有）"),
    gtipPh: t("Varsa yazın", "If you have it", "如有请填写"),
    pack: t("Ambalaj Türü", "Package type", "包装类型"),
    packs: ["Palet", "Koli", "Sandık", "Big Bag", "Varil", "IBC Tank", "Dökme Yük", "Rulo", "Paket", "Ambalajsız", "Diğer"].map((name, i) => opt(name, ["Pallet", "Carton", "Crate", "Big bag", "Drum", "IBC tank", "Bulk", "Roll", "Package", "Unpackaged", "Other"][i], ["托盘", "纸箱", "木箱", "大袋", "桶", "IBC 罐", "散货", "卷", "包装件", "无包装", "其他"][i])),
    containerTitle: t("Konteyner Bilgileri", "Container", "集装箱"),
    container: t("Konteyner Tipi", "Container type", "箱型"),
    containers: ["20 DC", "40 DC", "40 HC", "20 OT", "40 OT", "20 FR", "40 FR", "Reefer"].map((name) => ({ v: name, t: name })).concat([opt("Emin değilim", "Not sure", "不确定")]),
    boxCount: t("Konteyner Adedi", "Number of containers", "箱量"),
    boxMix: t("Farklı konteyner tiplerine de teklif almak istiyorum.", "I also want a quote for other container types.", "我也想要其他箱型的报价。"),
    dimsTitle: t("Yük Ölçüleri", "Cargo measurements", "货物尺寸"),
    groupTitle: t("Yük grubu", "Cargo group", "货物组"),
    pieces: t("Kap Adedi", "Number of pieces", "件数"),
    unitWeight: t("Birim Brüt Ağırlık (kg)", "Unit gross weight (kg)", "单件毛重（公斤）"),
    len: t("Uzunluk (cm)", "Length (cm)", "长（厘米）"),
    wid: t("Genişlik (cm)", "Width (cm)", "宽（厘米）"),
    hei: t("Yükseklik (cm)", "Height (cm)", "高（厘米）"),
    volLabel: t("Hacim", "Volume", "体积"),
    addLine: t("+ Farklı Ölçüde Yük Ekle", "+ Add a cargo group with different dimensions", "+ 添加不同尺寸的货物"),
    totalPieces: t("Toplam Kap", "Total pieces", "总件数"),
    totalKg: t("Toplam Brüt", "Total gross", "总毛重"),
    totalM3: t("Toplam Hacim", "Total volume", "总体积"),
    stackLabel: t("Yük İstiflenebilir mi?", "Can the cargo be stacked?", "货物可以堆叠吗？"),
    stackOpts: [opt("Evet", "Yes", "可以"), opt("Hayır", "No", "不可以"), opt("Bilinmiyor", "Unknown", "不确定")],
    dg: t("Tehlikeli Madde (ADR / IMDG / DGR)", "Dangerous goods (ADR / IMDG / DGR)", "危险品（ADR / IMDG / DGR）"),
    dgOpts: [opt("Hayır", "No", "否"), opt("Evet", "Yes", "是"), opt("Bilinmiyor", "Unknown", "不确定")],
    extrasLabel: t("İlave Hizmet Talepleri", "Extra services", "附加服务"),
    extras: [
      t("Nakliyat sigortası", "Cargo insurance", "货运保险"),
      t("Gümrük koordinasyonu", "Customs coordination", "报关协调"),
      t("Depolama / Antrepo", "Storage / bonded warehouse", "仓储 / 保税仓"),
      t("Refakatli taşıma", "Escorted transport", "护送运输"),
      t("Elleçleme", "Handling", "装卸"),
      t("Özel ekipman", "Special equipment", "专用设备"),
      t("Sıcaklık kontrollü taşıma", "Temperature-controlled transport", "温控运输"),
      t("Gemiye doğrudan teslimat", "Delivery to the vessel", "送船")
    ],
    fileTitle: t("Dosya Yükleme", "Upload files", "上传文件"),
    fileText: t("Çeki listesi, SDS, ürün görselleri ve teknik çizimler.", "Packing list, SDS, product photos and technical drawings.", "装箱单、SDS、产品图片和技术图纸。"),
    fileTypes: t("PDF, Excel, JPG, PNG", "PDF, Excel, JPG, PNG", "PDF、Excel、JPG、PNG"),
    note: t("Ek Açıklamalar", "Notes", "补充说明"),
    notePh: t("Yükleme koşulları, özel taşıma talepleri ve diğer bilgiler...", "Loading conditions, special requests and other details...", "装货条件、特殊运输要求和其他信息..."),
    name: t("Ad soyad", "Name", "姓名"),
    company: t("Firma", "Company", "公司"),
    email: t("E-posta", "Email", "电子邮箱"),
    send: t("Talebi gönder", "Send the request", "发送询价"),
    successTitle: t("Talep alındı.", "Request received.", "已收到询价。"),
    successText: t("Talep operation@tbglojistik.com adresine iletildi. 7/24 takip edilir, yazılı dönüş yapılır.", "The request was sent to operation@tbglojistik.com. It is monitored 24/7 and we reply in writing.", "询价已发到 operation@tbglojistik.com。我们全天候关注，并会书面回复。")
  };
}

function trackPage(t) {
  const ref = (tr, en, zh) => ({ v: tr, t: t(tr, en, zh) });
  return {
    title: t("Gönderi Takibi | TBG Logistics", "Shipment tracking | TBG Logistics", "货物查询 | TBG Logistics"),
    description: t(
      "Referans numaranızla gönderi durumu sorun. Operasyon, güncel bilgiyi e-posta adresinize yazar.",
      "Ask for a status with your reference. Operations replies by email.",
      "用参考号查询状态。操作台通过电子邮件回复。"
    ),
    crumb: t("Gönderi Takibi", "Tracking", "货物查询"),
    kicker: t("GÖNDERİ TAKİBİ", "TRACKING", "货物查询"),
    h1: t("Gönderinizin Her Aşamasında Yanınızdayız.", "We stay with the shipment while it moves.", "货物运输的每个阶段，我们都在。"),
    lede: t(
      "Yurt içi ve uluslararası gönderilerinizin güncel durumunu referans numaranız ile sorgulayabilir, operasyon ekibimizden taşıma sürecinize ilişkin bilgi alabilirsiniz.",
      "Ask for the current status of a domestic or international shipment with your reference. The operations team replies with what they can see on the file.",
      "用参考号查询国内或国际货物的当前状态，操作团队会按文件回复。"
    ),
    subject: "TBG Lojistik — Sevkiyat takip talebi",
    refType: t("Referans Türü", "Reference type", "参考号类型"),
    refs: [
      ref("TBG Referans Numarası", "TBG reference", "TBG 参考号"),
      ref("Konşimento Numarası (B/L)", "Bill of lading (B/L)", "提单号（B/L）"),
      ref("Konteyner Numarası", "Container number", "集装箱号"),
      ref("Hava Konşimentosu (AWB)", "Air waybill (AWB)", "空运单（AWB）"),
      ref("CMR Numarası", "CMR number", "CMR 号"),
      ref("Kargo Takip Numarası", "Parcel tracking number", "包裹单号"),
      ref("Rezervasyon Numarası", "Booking number", "订舱号")
    ],
    number: t("Referans Numarası", "Reference number", "参考号"),
    numberPh: t("Numarayı yazın", "Enter the number", "请输入号码"),
    name: t("Adınız ve Soyadınız", "Your name", "姓名"),
    namePh: t("Ad soyad", "Name", "姓名"),
    company: t("Firma Adı", "Company", "公司名称"),
    companyPh: t("İsteğe bağlı", "Optional", "选填"),
    email: t("E-posta", "Email", "电子邮箱"),
    emailPh: t("ornek@firma.com", "name@company.com", "name@company.com"),
    note: t("Ek Açıklama", "Note", "补充说明"),
    notePh: t("İsteğe bağlı", "Optional", "选填"),
    send: t("Gönderi Durumunu Sorgula", "Ask for the status", "查询货物状态"),
    successTitle: t("Sorgu alındı.", "Request received.", "已收到查询。"),
    successText: t(
      "Gönderi sorgulama talebiniz alınmıştır. Operasyon ekibimiz, gönderinizin güncel durumuna ilişkin bilgileri en kısa sürede e-posta adresiniz üzerinden paylaşacaktır.",
      "Your tracking request has been received. Operations will email the current status of the shipment.",
      "已收到查询。操作团队会尽快把货物的当前状态发到您的邮箱。"
    ),
    sideTitle: t("Uluslararası Taşıyıcı Takip Sistemleri", "Carrier tracking systems", "承运人官方查询"),
    sideText: t(
      "Konşimento, konteyner, AWB veya kargo takip numaranız ile ilgili taşıyıcının resmi takip sistemi üzerinden gönderinizin durumunu sorgulayabilirsiniz.",
      "With a bill of lading, container, AWB or parcel number you can also open the carrier’s own tracking page.",
      "有提单号、集装箱号、空运单号或包裹号时，也可以打开承运人自己的查询页。"
    ),
    sideNote: t("Taşıyıcıların resmi takip sistemlerine yönlendirme yapılır.", "These links open the carriers’ own tracking pages.", "这些链接打开承运人自己的查询页面。"),
    carrierGroups: carriers.map((group) => ({
      h: t(group.h.tr, group.h.en, group.h.zh),
      items: group.items.map(([name, href]) => ({ t: name, href }))
    }))
  };
}

function postList(t) {
  const P = (file, photo, img, tag, title, card, lede, blocks, extra = {}) => postBase({
    file, photo, img, alt: tag[0],
    cardTag: t(tag[0], tag[1], tag[2]),
    kicker: t(tag[0], tag[1], tag[2]),
    title: `${t(title[0], title[1], title[2])} | TBG Logistics`,
    description: t(card[0], card[1], card[2]),
    cardTitle: t(title[0], title[1], title[2]),
    cardText: t(card[0], card[1], card[2]),
    crumb: t(title[0], title[1], title[2]),
    h1: t(title[0], title[1], title[2]),
    lede: t(lede[0], lede[1], lede[2]),
    blocks: blocks.map((b) => b.h ? { h: t(b.h[0], b.h[1], b.h[2]) } : { p: t(b.p[0], b.p[1], b.p[2]) }),
    ...extra
  });
  return [
    P("blog-fcl-lcl.html", "sea.jpg", "img-sea", ["Denizyolu", "Ocean", "海运"],
      ["FCL ve LCL Taşımacılık Nedir? Aralarındaki Farklar Nelerdir?", "What are FCL and LCL, and how do they differ?", "什么是整箱和拼箱，差别在哪里？"],
      ["Hacim, maliyet ve teslimata göre model seçilir.", "The model follows volume, cost and delivery.", "按体积、成本和交付选择方式。"],
      ["Model, hacme, maliyete ve teslimat beklentisine göre seçilir.", "The choice follows volume, cost and the delivery you need.", "选择取决于体积、成本和您需要的交付。"],
      [
        { p: ["FCL’de konteyner bir göndericiye ayrılır. Kutunun fiziksel olarak dolu olması gerekmez. Hacmi yüksek, hassas veya özel koşulu olan yüklerde daha uygundur.", "In FCL the container is allocated to one shipper. It does not have to be physically full. It suits higher volume, sensitive cargo or cargo with special conditions.", "整箱把集装箱分给一个发货人。箱子不必在物理上装满。它更适合货量大、易损或有特殊条件的货物。"] },
        { h: ["FCL’nin sağladıkları", "What FCL gives you", "整箱带来什么"] },
        { p: ["Size ayrılmış konteyner, daha az konsolidasyon ve dekonsolidasyon, büyük hacimde maliyet avantajı ve daha az elleçleme teması.", "A dedicated container, less consolidation and deconsolidation, a cost advantage on larger volume, and fewer handling touches.", "独用集装箱、更少的集货和分拨、货量大时的成本优势，以及更少的装卸接触。"] },
        { h: ["LCL", "LCL", "拼箱"] },
        { p: ["LCL’de birden fazla gönderici aynı konteyneri paylaşır. Tam konteyner gerektirmeyen küçük ve orta hacimli yükler içindir. Küçük hacimde daha ekonomik olabilir; tam konteyner kiralamak gerekmez; planlama esnektir.", "In LCL several shippers share a container. It is for small and medium cargo that does not need a full box. It can be more economical, you do not hire a whole container, and planning stays flexible.", "拼箱由多个发货人共用一个集装箱，适合不需要整箱的中小货量。小货量时更经济，不必租整箱，计划也更灵活。"] },
        { h: ["Fark nerede", "Where they differ", "差别在哪里"] },
        { p: ["FCL kapasiteyi size ayırır, LCL paylaştırır. FCL çoğu zaman konteyner başına, LCL hacim, ağırlık ve tarifeye göre fiyatlanır. LCL elleçleme ve süre ekleyebilir.", "FCL allocates the capacity to you; LCL shares it. FCL is often priced per container, LCL by volume, weight and the tariff. LCL can add handling and time.", "整箱把舱位分给您，拼箱则共享。整箱多按箱计价，拼箱按体积、重量和费率。拼箱可能增加装卸和时间。"] },
        { p: ["Seçim yalnızca navluna bakmaz: hacim ve ağırlık, ürün, yükleme ve teslim adresleri, transit beklentisi, çıkış ve varış liman masrafları, depolama ve elleçleme, konteyner free time ve Incoterms birlikte okunur.", "The choice is not only the freight: volume and weight, the product, the addresses, the transit you expect, origin and destination port charges, storage and handling, container free time and Incoterms are read together.", "不能只看运费：体积和重量、产品、装卸地址、预期时效、起运和目的港费用、仓储和装卸、免费用箱期以及 Incoterms 要一起看。"] },
        { p: ["TBG, FCL ve LCL seçeneklerini ve yurt içi bağlantıları değerlendirir. Karşılaştırma için teklif isteyebilirsiniz.", "TBG compares FCL and LCL and the domestic connections. Ask for a quote if you want both columns.", "TBG 会比较整箱、拼箱和国内衔接。需要两栏对比时可以询价。"] }
      ]),
    P("blog-ftl-ltl.html", "road.jpg", "img-road", ["Karayolu", "Road", "公路"],
      ["FTL ve LTL Taşımacılık Nedir? Aralarındaki Farklar Nelerdir?", "What are FTL and LTL, and how do they differ?", "什么是整车和拼车，差别在哪里？"],
      ["Komple araç ile paylaşılan araç arasındaki seçim.", "Choosing between a dedicated vehicle and a shared one.", "在独用车辆和共享车辆之间选择。"],
      ["Komple araç bir müşteriye ayrılır. Parsiyelde birkaç müşteri aynı aracı paylaşır.", "A full truck is allocated to one customer. In groupage several customers share the vehicle.", "整车分给一个客户。拼车由几个客户共用一辆车。"],
      [
        { p: ["FTL’de araç bir müşteriye ayrılır; fiziksel olarak dolu olmak zorunda değildir. Doğrudan teslim, daha az aktarma ve elleçleme, büyük hacimde maliyet avantajı ve daha esnek yükleme-teslim planı sağlar.", "In FTL the vehicle is for one customer and does not have to be physically full. It gives a direct delivery, less transfer and handling, a cost advantage on larger volume, and a more flexible loading and delivery plan.", "整车把车辆分给一个客户，不必在物理上装满。它带来直送、更少的转运和装卸、货量大时的成本优势，以及更灵活的装卸计划。"] },
        { p: ["LTL’de birkaç müşteri aynı aracı paylaşır. Küçük yükte daha ekonomik olabilir, kapasite daha verimli kullanılır, düzenli küçük partilere uyar ve kullanılan kapasiteye göre fiyatlanır.", "In LTL several customers share the vehicle. It can be more economical for smaller cargo, uses capacity more tightly, suits regular small lots, and is priced on the capacity you use.", "拼车由几个客户共用车辆。小货量时更经济，运力用得更紧，适合定期小批量，并按占用的运力计价。"] },
        { p: ["Seçim ağırlığa, hacme, palet adedine, istiflenebilirliğe, teslim süresine ve güzergâha bağlıdır. Acil veya hassas yük komple araca, daha küçük yük parsiyele gidebilir.", "The choice depends on weight, volume, pallet count, stackability, delivery time and the route. Urgent or sensitive cargo may take a full truck; smaller cargo may take groupage.", "选择取决于重量、体积、托盘数、可否堆叠、交期和路线。紧急或易损货物可能走整车，较小的货物可能走拼车。"] },
        { p: ["TBG, yurt içi ve uluslararası komple, parsiyel ve ekspres karayolu seçeneklerini aynı talepte karşılaştırır.", "TBG can compare domestic and international full-truck, groupage and express options on the same request.", "TBG 可以在同一次询价里比较国内和国际的整车、拼车和快递。"] }
      ]),
    P("blog-incoterms.html", "docs.jpg", "img-docs", ["Dış Ticaret", "Trade", "外贸"],
      ["Incoterms 2020 Teslim Şekilleri Nelerdir?", "What are the Incoterms 2020 delivery terms?", "Incoterms 2020 有哪些交货条款？"],
      ["Teslim, navlun, maliyet ve risk için ICC kuralları.", "ICC rules for delivery, freight, cost and risk.", "国际商会关于交付、运费、费用和风险的规则。"],
      ["Incoterms 2020, teslimin nerede yapıldığını, navlunun ve riskin nerede el değiştirdiğini söyler. Mülkiyet devrini veya ödeme şeklini tek başına belirlemez.", "Incoterms 2020 say where delivery happens and where freight and risk change hands. They do not by themselves set transfer of title or payment terms.", "Incoterms 2020 说明在哪里交货、运费和风险在哪里转移。它们本身不决定所有权转移或付款方式。"],
      [
        { h: ["Tüm taşıma modları", "Any mode", "任何运输方式"] },
        { p: ["EXW iş yerinde teslim. FCA belirlenen yerde taşıyıcıya teslim. CPT taşıma ücreti belirlenen varış yerine kadar ödenmiş teslim. CIP taşıma ve sigorta ücreti ödenmiş teslim. DAP belirlenen yerde, boşaltmaya hazır teslim. DPU belirlenen yerde boşaltılmış teslim. DDP ithalat vergileri ödenmiş teslim.", "EXW: at the seller’s premises. FCA: to the carrier at the named place. CPT: carriage paid to the named destination. CIP: carriage and insurance paid. DAP: at the named place, ready for unloading. DPU: unloaded at the named place. DDP: delivered duty paid.", "EXW 工厂交货。FCA 货交承运人。CPT 运费付至。CIP 运费保险费付至。DAP 目的地交货。DPU 目的地卸货交货。DDP 完税后交货。"] },
        { h: ["Deniz ve iç su", "Sea and inland waterway", "海运与内河"] },
        { p: ["FAS gemi yanında teslim. FOB gemi üzerinde teslim. CFR mal bedeli ve navlun. CIF mal bedeli, sigorta ve navlun.", "FAS: alongside the ship. FOB: on board. CFR: cost and freight. CIF: cost, insurance and freight.", "FAS 船边交货。FOB 船上交货。CFR 成本加运费。CIF 成本、保险费加运费。"] },
        { p: ["Ana navlunu kural olarak alıcı öder: EXW, FCA, FAS, FOB. Satıcı öder: CPT, CIP, CFR, CIF, DAP, DPU, DDP. Navlunu ödemek ile riskin geçtiği yer, özellikle C grubunda aynı nokta değildir.", "As a rule the buyer pays the main freight under EXW, FCA, FAS and FOB. The seller pays it under CPT, CIP, CFR, CIF, DAP, DPU and DDP. Paying the freight is not the same point as the transfer of risk, especially on the C terms.", "通常买方支付主运费的是 EXW、FCA、FAS、FOB。卖方支付的是 CPT、CIP、CFR、CIF、DAP、DPU、DDP。支付运费和风险转移不是同一点，C 组尤其如此。"] },
        { p: ["TBG, seçilen terime göre taşıma kapsamını yazmanıza ve navlunu karşılaştırmanıza yardımcı olur.", "TBG helps set the transport scope for the term you choose and compare the freight.", "TBG 帮您按所选条款写出运输范围，并比较运费。"] }
      ]),
    P("blog-demuraj.html", "sea.jpg", "img-sea", ["Denizyolu", "Ocean", "海运"],
      ["Demuraj, Detention ve Free Time Nedir?", "What are demurrage, detention and free time?", "什么是滞箱费、滞期费和免费用箱期？"],
      ["Konteyner kullanımı ve liman maliyetleri toplam maliyeti etkiler.", "Container use and port costs change the total.", "用箱和港口费用会改变总成本。"],
      ["Konteynerin limanda ve liman dışında ne kadar kalabileceği, navlunun dışındaki maliyeti belirler.", "How long the container may stay in the port and outside it decides costs that sit outside the freight.", "集装箱可以在港内和港外停留多久，决定运费以外的费用。"],
      [
        { p: ["Free time, taşıyıcının demuraj veya detention başlamadan önce tanıdığı süredir. Armatöre, limana, ekipmana ve sözleşmeye göre değişir.", "Free time is the period the carrier allows before demurrage or detention. It varies by carrier, port, equipment and the contract.", "免费用箱期是承运人在滞箱或超期使用开始前给予的时间。它因承运人、港口、箱型和合同而不同。"] },
        { p: ["Demuraj, konteyner free time’ı aşarak limanda veya terminalde kaldığında oluşan ek ücrettir. Gümrük, eksik belge veya teslim planındaki gecikme bunu büyütebilir.", "Demurrage is the extra charge when the container stays in the port or terminal beyond free time. Customs, missing documents or a late delivery plan can increase it.", "滞箱费是集装箱在港内或堆场超过免费用箱期后产生的额外费用。报关、缺文件或交付计划延误都会把它放大。"] },
        { p: ["Detention, konteyner terminal dışında free time’ı aşarak tutulduğunda oluşur. İthalatta kutu boşaltılıp boş iade gecikince sık görülür. Bazı taşıyıcılar iki ücreti birleştirir.", "Detention is the extra charge when the container is kept outside the terminal beyond free time. On import it often appears when the box is unpacked and the empty return is late. Some carriers combine the two charges.", "超期使用费是集装箱在堆场外超过免费用箱期被占用时产生的。进口中拆箱后空箱迟还时很常见。有的承运人把两项费用合并。"] },
        { p: ["Ardiye, liman, terminal veya depodaki depolama ücretidir. Demurajdan farklıdır.", "Storage is the charge for keeping cargo at the port, terminal or warehouse. It is different from demurrage.", "堆存费是货物在港口、堆场或仓库存放的费用，与滞箱费不同。"] },
        { h: ["Ek ücreti azaltmak için", "To avoid the extras", "如何减少额外费用"] },
        { p: ["Rezervasyondan önce free time’ı sorun. Gümrük belgelerini zamanında hazırlayın. Varış ve tahliyeyi izleyin. İç nakliyeyi erken planlayın. Boş iadeyi takip edin. Gerekiyorsa ek free time isteyin.", "Check free time before booking. Prepare customs documents on time. Watch arrival and discharge. Plan the inland haulage early. Track the empty return. Ask for extra free time when you need it.", "订舱前先问免费用箱期。及时准备报关文件。跟踪到港和卸船。提早安排内陆运输。跟踪空箱归还。需要时申请额外免费用箱期。"] },
        { p: ["TBG, konteyner taşıması, liman işi ve iç nakliyeyi koordine ederek kaçınılabilir ek maliyetleri azaltmaya çalışır.", "TBG coordinates the container move, the port work and the inland haulage to reduce extras that can be avoided.", "TBG 协调集装箱运输、港口作业和内陆运输，以减少可以避免的额外费用。"] }
      ]),
    P("blog-ithalat-belgeler.html", "docs.jpg", "img-docs", ["Gümrük ve Dış Ticaret", "Customs and trade", "报关与外贸"],
      ["İthalat ve İhracatta Gerekli Belgeler Nelerdir?", "Which documents are needed for import and export?", "进出口需要哪些文件？"],
      ["Liste, GTİP, menşe, taşıma şekli ve güncel mevzuata göre değişir.", "The list depends on the HS code, origin, mode and the current rules.", "清单取决于 HS 编码、原产地、运输方式和现行规定。"],
      ["Yanlış veya eksik belge gümrükte beklemeye, ardiyeye ve taşımanın bozulmasına yol açabilir. Aşağıdaki liste her dosya için kesin liste değildir.", "Wrong or missing documents can hold the cargo in customs, add storage and break the transport plan. The list below is not a final list for every file.", "错误或缺失的文件会让货物停在海关、增加堆存，并打乱运输。下面的清单不是每票货的最终清单。"],
      [
        { h: ["Ticari belgeler", "Commercial documents", "商业单证"] },
        { p: ["Ticari fatura, çeki listesi, proforma, satış sözleşmesi veya sipariş. Fatura ile çeki listesi; tanım, miktar, ağırlık, gönderici ve alıcıda uyumlu olmalıdır.", "Commercial invoice, packing list, proforma, sales contract or order. The invoice and the packing list should agree on description, quantity, weight, shipper and consignee.", "商业发票、装箱单、形式发票、销售合同或订单。发票和装箱单应在品名、数量、重量、发货人和收货人上一致。"] },
        { h: ["Taşıma belgeleri", "Transport documents", "运输单证"] },
        { p: ["Karayolunda CMR, denizde konşimento, havada AWB, demiryolunda CIM veya SMGS.", "Road uses CMR, ocean the bill of lading, air the AWB, rail CIM or SMGS.", "公路用 CMR，海运用提单，空运用空运单，铁路用 CIM 或 SMGS。"] },
        { h: ["Dolaşım ve menşe", "Circulation and origin", "流通与原产地"] },
        { p: ["A.TR, EUR.1, EUR-MED, menşe şahadetnamesi veya menşe beyanı; ürüne, ülkeye ve anlaşmaya bağlıdır.", "A.TR, EUR.1, EUR-MED, a certificate of origin or an origin declaration, depending on the product, the country and the agreement.", "A.TR、EUR.1、EUR-MED、原产地证或原产地声明，取决于产品、国家和协定。"] },
        { h: ["Ürüne özel", "Product-specific", "按产品"] },
        { p: ["SDS, TDS, analiz sertifikası, uygunluk belgeleri, sağlık ve bitki sağlığı sertifikaları, izinler. Hangi belgenin gerektiği GTİP, menşe, taşıma şekli ve güncel mevzuata göre değişir.", "SDS, TDS, a certificate of analysis, conformity documents, health and phytosanitary certificates, permits. What is required depends on the HS code, origin, mode and the current law.", "SDS、TDS、分析证书、合格文件、卫生和植物检疫证书、许可。需要什么取决于 HS 编码、原产地、运输方式和现行法律。"] },
        { p: ["TBG taşıma belgelerini koordine eder ve yetkili müşavirlerle çalışır. TBG gümrük müşaviri değildir.", "TBG coordinates transport documents and works with licensed brokers. TBG is not the broker.", "TBG 协调运输单证，并与持证报关行合作。TBG 不是报关行。"] }
      ]),
    P("blog-atr-eur1.html", "docs.jpg", "img-docs", ["Dış Ticaret", "Trade", "外贸"],
      ["A.TR, EUR.1 ve Menşe Şahadetnamesi Arasındaki Farklar Nelerdir?", "How do A.TR, EUR.1 and a certificate of origin differ?", "A.TR、EUR.1 和原产地证有什么不同？"],
      ["Bu belgeler birbirinin yerine geçmez.", "These documents are not interchangeable.", "这些文件不能互相替代。"],
      ["Hangi belgenin kullanılacağı ihracat ve ithalat ülkesine, GTİP’e, menşeye, serbest dolaşım durumuna ve yürürlükteki mevzuata bağlıdır.", "Which document applies depends on the export and import country, the HS code, origin, free-circulation status and the current customs rules.", "用哪一种取决于出口国和进口国、HS 编码、原产地、自由流通状态和现行海关规定。"],
      [
        { p: ["A.TR, Türkiye ile Avrupa Birliği gümrük birliği kapsamında eşyanın serbest dolaşımda olduğunu gösterir. Menşe şahadetnamesi değildir ve üretildiği ülkeyi tek başına göstermez. Kullanımı, eşyanın gümrük birliği kapsamında olup olmadığına bağlıdır.", "A.TR, under the Türkiye–EU customs union, shows that the goods are in free circulation. It is not a certificate of origin and does not by itself show the country of manufacture. It can be used when the goods are in the customs union.", "A.TR 在土耳其与欧盟关税同盟下表明货物处于自由流通。它不是原产地证，本身也不表明制造国。货物是否在关税同盟范围内，决定它能否使用。"] },
        { p: ["EUR.1, ilgili anlaşmadaki menşe kuralları karşılandığında tercihli menşei belgeler. Tercihli vergi uygulanmasına imkân verebilir.", "EUR.1 documents preferential origin when the origin rules of the relevant agreement are met. It can allow a preferential duty.", "EUR.1 在满足相关协定的原产地规则时证明优惠原产地，从而可能适用优惠税率。"] },
        { p: ["Menşe şahadetnamesi, menşe ülkeyi belgeler. Genellikle tercihli değildir. Ticaret politikası önlemleri ve ek vergilerde önem taşır.", "A certificate of origin documents the country of origin. It is generally non-preferential. It matters for trade-policy measures and extra duties.", "原产地证证明原产国。它通常不是优惠性的，在贸易政策措施和额外关税中很重要。"] },
        { p: ["TBG belge koordinasyonuna destek olur ve uygunluk için müşavirlerle çalışır. Hangi belgenin düzenleneceğine müşavir ve ilgili mevzuat karar verir.", "TBG supports document coordination and works with brokers on whether a document fits. The broker and the current rules decide which document is issued.", "TBG 协助单证协调，并与报关行确认是否适用。签发哪一种文件由报关行和现行规定决定。"] }
      ]),
    P("blog-konteyner-tipleri.html", "sea.jpg", "img-sea", ["Denizyolu", "Ocean", "海运"],
      ["Konteyner Türleri, Ölçüleri ve Kullanım Alanları", "Container types, sizes and where they are used", "集装箱类型、尺寸和用途"],
      ["Ölçüler yaklaşıktır; üreticiye ve taşıyıcıya göre değişir.", "The figures are approximate and vary by maker and carrier.", "尺寸为近似值，因制造商和承运人而不同。"],
      ["Seçim ölçüye, ağırlığa, ürüne, yükleme yöntemine ve güzergâha bağlıdır. Aşağıdaki iç ölçüler ve hacimler yaklaşıktır; kapı açıklığı ve taşıma kapasitesi de değişir.", "The choice depends on dimensions, weight, the product, the loading method and the route. The internal sizes and volumes below are approximate; door opening and payload also vary.", "选择取决于尺寸、重量、产品、装货方式和路线。下面的内尺寸和体积是近似值；门开和载重也会变化。"],
      [
        { p: ["20 GP kuru yük, yoğun hammadde, metal, palet ve genel kargo için kullanılır. Yaklaşık iç ölçü 5,90 × 2,35 × 2,39 metre, yaklaşık 33 m³.", "20 GP is used for dry cargo, dense raw materials, metal, pallets and general cargo. About 5.90 × 2.35 × 2.39 m inside, about 33 m³.", "20 GP 用于干货、密度高的原料、金属、托盘和普货。内尺寸约 5.90 × 2.35 × 2.39 米，约 33 立方米。"] },
        { p: ["40 GP daha yüksek hacimli genel kargo içindir. Yaklaşık 12,03 × 2,35 × 2,39 metre, yaklaşık 67 m³.", "40 GP is for higher-volume general cargo. About 12.03 × 2.35 × 2.39 m, about 67 m³.", "40 GP 用于体积更大的普货。约 12.03 × 2.35 × 2.39 米，约 67 立方米。"] },
        { p: ["40 HC, 40 GP’den daha yüksektir. Yaklaşık 12,03 × 2,35 × 2,69 metre, yaklaşık 76 m³.", "40 HC is taller than 40 GP. About 12.03 × 2.35 × 2.69 m, about 76 m³.", "40 HC 比 40 GP 更高。约 12.03 × 2.35 × 2.69 米，约 76 立方米。"] },
        { p: ["Reefer sıcaklık kontrollü gıda, ilaç ve hassas ürünler içindir. Open Top üstten yüklenen makine ve yüksek yük içindir. Flat Rack ağır ve gabari dışı yük içindir. Tank, uygunluk şartıyla sıvılar içindir.", "Reefer is for temperature-controlled food, pharmaceuticals and sensitive goods. Open top is for machinery and tall cargo loaded from above. Flat rack is for heavy and out-of-gauge cargo. Tank is for liquids when the product is suitable.", "冷藏箱用于温控食品、药品和敏感货物。开顶箱用于从上方装入的机械和高货。框架箱用于重货和超限货。罐箱在货物适合时装液体。"] },
        { p: ["TBG, standart veya özel ekipman seçimine yardımcı olur. Kesin ölçü ve payload, seçilen armatörün ekipmanına göre teyit edilir.", "TBG helps choose standard or special equipment. The exact size and payload are confirmed against the carrier’s equipment.", "TBG 协助选择标准或特种设备。确切尺寸和载重要按所选船公司的设备确认。"] }
      ],
      {
        tableHead: [t("Konteyner", "Container", "集装箱"), t("İç uzunluk", "Internal length", "内长"), t("İç genişlik", "Internal width", "内宽"), t("İç yükseklik", "Internal height", "内高"), t("Yaklaşık hacim", "Approx. volume", "大约体积")],
        table: [["20 GP", "5,90 m", "2,35 m", "2,39 m", "33 m³"], ["40 GP", "12,03 m", "2,35 m", "2,39 m", "67 m³"], ["40 HC", "12,03 m", "2,35 m", "2,69 m", "76 m³"]]
      }),
    P("blog-arac-tipleri.html", "road.jpg", "img-road", ["Karayolu", "Road", "公路"],
      ["Nakliye Araç Tipleri ve Yükleme Kapasiteleri Nelerdir?", "Which truck types are used, and what can they carry?", "有哪些货车类型，能装多少？"],
      ["Kapasite araca, dingile ve yasal sınırlara göre değişir.", "Capacity depends on the vehicle, the axles and the legal limits.", "运力取决于车辆、车轴和法定限重。"],
      ["Aşağıdaki tarifler tipleri ayırt etmek içindir. Taşıma kapasitesi teknik özelliğe, dingil sayısına ve yasal ağırlık sınırlarına bağlıdır.", "The descriptions below separate the types. Payload depends on the specification, the axles and the legal weight limits.", "下面的说明用来区分车型。载重取决于技术规格、车轴数和法定限重。"],
      [
        { p: ["Minivan ve Sprinter; küçük, acil, zaman hassasiyeti olan ekspres yedek parça ve ticari ürünler içindir. Kamyonet; şehir içi dağıtım, küçük ticari yük ve paletli yükler içindir.", "A van or Sprinter is for small, urgent, time-sensitive express spares and commercial goods. A light truck is for city distribution, smaller commercial cargo and palletised loads.", "面包车和 Sprinter 用于小件、紧急、有时效的快递备件和商品。轻卡用于城市配送、较小的商业货物和托盘货。"] },
        { p: ["Kamyon ve 10 teker; orta ve ağır şehirler arası sanayi ürünü, hammadde ve palet içindir. Tenteli tır yurt içi ve uluslararası taşımanın yaygın aracıdır. Standart 13,60 m dorse, istif uygunsa çoğu zaman yaklaşık 33 Euro palet alır.", "A truck and a 10-wheeler suit medium and heavy intercity industrial goods, raw materials and pallets. A curtain trailer is common for domestic and international work. A standard 13.60 m trailer often takes about 33 Euro pallets when the stow fits.", "卡车和十轮车适合中重型城际工业品、原料和托盘。帘布挂车是国内和国际运输的常见车辆。标准 13.60 米挂车在配载合适时通常约装 33 个欧标托盘。"] },
        { p: ["Mega dorse standart tenteliden daha yüksektir; otomotiv, makine ve hacimli yükte kullanılır. Açık kasa üstten veya yandan yüklenen makine, çelik, boru ve endüstriyel ekipman içindir. Lowbed ağır, yüksek ve gabari dışı yük, tesis ve proje kargosu içindir. Frigorifik sıcaklık kontrollü taşıma içindir.", "A mega trailer is taller than a standard curtain and is used for automotive, machinery and bulky cargo. An open truck is for machinery, steel, pipe and industrial equipment loaded from the top or the side. A lowbed is for heavy, tall and out-of-gauge cargo, plant and project cargo. A reefer is for temperature-controlled transport.", "超高挂车比标准帘布更高，用于汽车、机械和大件。平板车用于从顶部或侧面装入的机械、钢材、管材和工业设备。低平板用于重货、高货、超限货、成套设备和项目货。冷藏车用于温控运输。"] },
        { p: ["Seçimde toplam ağırlık, uzunluk, genişlik, yükseklik, palet veya kap adedi, istif, yükleme ve boşaltma yöntemi, güzergâh ve yasal sınırlar ile özel ekipman birlikte bakılır.", "Look together at total weight, length, width, height, pallet or piece count, stackability, how it is loaded and unloaded, the route, the legal limits and any special equipment.", "要一起看总重、长宽高、托盘或件数、可否堆叠、装卸方式、路线、法定限制和专用设备。"] },
        { p: ["TBG, minivandan ağır yüke kadar aracı yükünüze göre planlar.", "TBG plans the vehicle for your cargo, from a van through to heavy haulage.", "TBG 按货物规划车辆，从面包车到重货。"] }
      ]),
    P("blog-hacimsel-agirlik.html", "air.jpg", "img-air", ["Havayolu", "Air", "空运"],
      ["Havayolu Taşımacılığında Hacimsel Ağırlık Nasıl Hesaplanır?", "How is volumetric weight calculated in air freight?", "空运的体积重量如何计算？"],
      ["Ücretlendirilen ağırlık, brüt ile hacimsel ağırlığın büyük olanıdır.", "Chargeable weight is the greater of gross and volumetric weight.", "计费重量取毛重和体积重量中较大的一个。"],
      ["Navlun yalnızca fiziksel ağırlığa bakmaz. Brüt ağırlık ambalajı ve paleti de içerir. Hacimsel ağırlık, kapladığı yeri bir ağırlığa çevirir.", "Freight is not only the physical weight. Gross weight includes the packaging and the pallet. Volumetric weight turns the space the cargo occupies into a weight.", "运费不只看实际重量。毛重包括包装和托盘。体积重量把货物占用的空间换算成重量。"],
      [
        { p: ["Bu yazıdaki standart hava kargo formülü: uzunluk (cm) × genişlik (cm) × yükseklik (cm) / 6000.", "The standard air-cargo formula in this note is length (cm) × width (cm) × height (cm) / 6000.", "本文使用的空运公式是：长（厘米）× 宽（厘米）× 高（厘米）/ 6000。"] },
        { p: ["Örnek: 120 × 80 × 100 cm ve brüt 100 kg. Hacimsel ağırlık 120 × 80 × 100 / 6000 = 160 kg. Ücretlendirilen ağırlık 160 kg’dır, çünkü hacimsel ağırlık brütten büyüktür.", "Example: 120 × 80 × 100 cm and 100 kg gross. Volumetric weight is 120 × 80 × 100 / 6000 = 160 kg. Chargeable weight is 160 kg, because the volumetric weight is higher than the gross.", "例子：120 × 80 × 100 厘米，毛重 100 公斤。体积重量为 120 × 80 × 100 / 6000 = 160 公斤。计费重量是 160 公斤，因为体积重量高于毛重。"] },
        { p: ["Taşıyıcılar yuvarlama, asgari ücret ve bölen konusunda farklılaşabilir. Ekspres kargoda bölen başka olabilir.", "Carriers can differ on rounding, minimums and the divisor. Express parcels may use a different divisor.", "承运人在取整、最低收费和除数上可能不同。快递可能使用另一个除数。"] },
        { p: ["Teklif için ölçü, brüt ağırlık, kap veya palet adedi, ürün tanımı, yükleme ve teslim adresleri, hazır tarihi ve özel koşullar gerekir.", "A quote needs the dimensions, gross weight, piece or pallet count, a product description, the addresses, the ready date and any special conditions.", "询价需要尺寸、毛重、件数或托盘数、品名、装卸地址、备妥日期和特殊条件。"] }
      ],
      {
        calc: "6000",
        calcTitle: t("Hacimsel ağırlık hesaplayıcı", "Volumetric weight calculator", "体积重量计算器"),
        calcL: t("Uzunluk (cm)", "Length (cm)", "长（厘米）"),
        calcW: t("Genişlik (cm)", "Width (cm)", "宽（厘米）"),
        calcH: t("Yükseklik (cm)", "Height (cm)", "高（厘米）"),
        calcOut: t("Hacimsel ağırlık", "Volumetric weight", "体积重量"),
        calcNote: t("Formül: uzunluk × genişlik × yükseklik / 6000. Taşıyıcıya göre yuvarlama ve bölen değişebilir.", "Formula: length × width × height / 6000. Rounding and the divisor can change by carrier.", "公式：长 × 宽 × 高 / 6000。取整和除数可能因承运人而不同。")
      }),
    P("blog-tehlikeli-yuk.html", "docs.jpg", "img-docs", ["Lojistik Bilgileri", "Logistics notes", "物流说明"],
      ["ADR ve IMDG Taşımacılığı", "ADR and IMDG transport", "ADR 与 IMDG 运输"],
      ["Her tehlikeli madde her hatta kabul edilmez.", "Not every dangerous good is accepted on every route.", "不是每一种危险品都能上每一条线路。"],
      ["ADR karayolunda, IMDG denizde ambalajlı tehlikeli maddenin sınıflandırma, ambalaj, işaretleme ve taşıma kurallarını anlatır. TBG malı sınıflandırmaz.", "ADR covers dangerous goods by road, and the IMDG Code covers packed dangerous goods by sea: classification, packing, marks and the carriage rules. TBG does not classify the goods.", "ADR 规范公路危险品，IMDG 规则规范海运包装危险品：分类、包装、标记和运输规则。TBG 不对货物做分类。"],
      [
        { p: ["Dokuz sınıf şöyle anılır: 1 patlayıcılar, 2 gazlar, 3 alevlenir sıvılar, 4 alevlenir katılar ve ilgili maddeler, 5 yükseltgenler ve organik peroksitler, 6 zehirli ve bulaşıcı maddeler, 7 radyoaktif maddeler, 8 aşındırıcılar, 9 diğer tehlikeli maddeler.", "The nine classes are: 1 explosives, 2 gases, 3 flammable liquids, 4 flammable solids and related substances, 5 oxidisers and organic peroxides, 6 toxic and infectious substances, 7 radioactive materials, 8 corrosives, 9 other dangerous goods.", "九类通常是：1 爆炸品，2 气体，3 易燃液体，4 易燃固体及相关物质，5 氧化性物质和有机过氧化物，6 毒性物质和感染性物质，7 放射性物质，8 腐蚀性物质，9 其他危险品。"] },
        { p: ["Taşımadan önce ürün tanımı, SDS, UN numarası, sınıf, varsa ambalaj grubu, ambalaj tipi ve miktar ile moda özel beyanlar gerekir. SDS, tüm taşıma belgelerinin yerine geçmez.", "Before transport you need the product description, the SDS, the UN number, the class, the packing group if there is one, the packing type and quantity, and the declarations for that mode. An SDS does not replace every transport document.", "运输前需要品名、SDS、UN 编号、类别、如有包装类别、包装形式和数量，以及该运输方式要求的声明。SDS 不能代替全部运输单证。"] },
        { p: ["Doğru sınıflandırma, uygun ambalaj, taşıyıcının kabulü ve yasal koşullar gerekir. Her tehlikeli madde her modda ve her güzergâhta kabul edilmez.", "Correct classification, suitable packing, the carrier’s acceptance and the legal conditions are all required. Not every dangerous good is accepted on every mode or route.", "需要正确分类、合适包装、承运人接受以及符合法律规定。不是每一种危险品都能走每一种方式和每一条路线。"] },
        { p: ["TBG, talebi belgelere, kurallara, ekipmana ve taşıyıcının kabulüne göre değerlendirir. Sınıflandırma ve yasal beyan ilgili mevzuat ile yetkili tarafların işidir.", "TBG reviews the request against the documents, the rules, the equipment and the carrier’s acceptance. Classification and the legal declaration belong to the rules and the competent parties.", "TBG 按单证、规则、设备和承运人是否接受来评估询价。分类和法定申报属于相关规定和有权办理的一方。"] }
      ]),
    P("blog-tersane-lojistik.html", "port.jpg", "img-port", ["Tersane ve Denizcilik", "Shipyard and maritime", "船厂与海事"],
      ["Tersane ve Gemi Lojistiği Nedir?", "What is shipyard and vessel logistics?", "什么是船厂与船舶物流？"],
      ["Takvim ve süreklilik için planlama gerekir.", "The calendar and continuity need a plan.", "日程和连续性需要一份计划。"],
      ["Tersane lojistiği malzeme, ekipman ve yedek parçayı tedarik noktasından tersaneye taşır. Gemi lojistiği bunları gemiye, limana veya teslim noktasına ulaştırır.", "Shipyard logistics moves materials, equipment and spare parts from the supply point to the yard. Vessel logistics takes equipment, spares and other materials to the ship, the port or the delivery point.", "船厂物流把材料、设备和备件从供应点运到船厂。船舶物流把设备、备件和其他物料送到船上、港口或交付点。"],
      [
        { p: ["Gemi programı ve limanda kalış süresi, zamanı önemli kılar. Yalova ve Altınova tersanelerine yakın olmak, bu teslimatlar için operasyon avantajıdır. TBG tersane değildir.", "The sailing programme and the time in port make timing important. Being close to the Yalova and Altınova yards is an operational advantage for these deliveries. TBG is not a shipyard.", "船期和在港时间让时效变得重要。靠近亚洛瓦和阿尔特诺瓦船厂，是这些交付的操作优势。TBG 不是船厂。"] },
        { p: ["Taşınanlar arasında makine ve makine ekipmanı, pompa, valf, borulama, elektrik ve otomasyon, seyir ve haberleşme, gemi sacı ve çelik yapılar, güverte ekipmanı, can kurtarma ekipmanı, bakım malzemeleri ve acil gemi yedek parçaları vardır.", "The goods include engines and engine equipment, pumps, valves, piping, electrical and automation equipment, navigation and communication gear, ship plate and steel structures, deck equipment, lifesaving equipment, maintenance materials and urgent ship spares.", "货物包括主机和主机设备、泵、阀、管路、电气和自动化、导航和通信、船板和钢结构、甲板设备、救生设备、维修材料和紧急船舶备件。"] },
        { p: ["Plan; yükleme ve teslim tarihini, gemi programını, proje numarasını, gümrük durumunu ve teslim şeklini dikkate alır. Acil yük ekspres karayolu veya havayolu olabilir. Büyük ekipman denizyolu ve proje kargosu olabilir.", "The plan looks at the loading and delivery dates, the ship’s programme, the project number, the customs status and the delivery term. Urgent cargo may move by express road or air. Large equipment may move by sea and as project cargo.", "计划要看装卸日期、船期、项目号、海关状态和交货条款。紧急货物可以走快递公路或空运。大型设备可以走海运和项目货。"] },
        { p: ["Gemiye doğrudan teslimat; liman giriş izni, gümrük ve gemi acentesi koşulları uygunsa yapılır.", "Delivery to the vessel is arranged when the port-entry permits, customs and the ship agent allow it.", "送船要在港口准入、报关和船舶代理的条件允许时进行。"] },
        { p: ["TBG yurt içi ve uluslararası taşıma, acil yedek parça, proje kargo, tersane teslimatı ve koşullar uygunsa gemiye doğrudan teslimatı koordine eder.", "TBG coordinates domestic and international transport, urgent spares, project cargo, yard delivery and, when the conditions allow, delivery to the vessel.", "TBG 协调国内和国际运输、紧急备件、项目货、船厂交付，以及条件允许时的送船。"] }
      ]),
    P("blog-navlun.html", "docs.jpg", "img-docs", ["Lojistik Bilgileri", "Logistics notes", "物流说明"],
      ["Navlun Nedir? Taşıma Maliyetleri Nasıl Hesaplanır?", "What is freight, and how are transport costs built?", "什么是运费，运输成本如何构成？"],
      ["Navlun, yükü çıkıştan varışa taşımanın bedelidir. Tek satırdan ibaret değildir.", "Freight is the price of moving cargo from origin to destination. It is not a single line.", "运费是把货物从起点运到终点的价格。它不是单独一行。"],
      ["Adresler, güzergâh, mod, ağırlık ve hacim, araç veya konteyner, ürün, teslim süresi, yakıt ve piyasa, özel ekipman ile dönemsel kapasite fiyatı birlikte etkiler.", "Addresses, the route, the mode, weight and volume, the vehicle or container, the product, the delivery time, fuel and the market, special equipment, and seasonal capacity all affect the price.", "地址、路线、方式、重量和体积、车辆或集装箱、产品、交期、燃油和市场、专用设备以及季节性运力都会影响价格。"],
      [
        { p: ["Karayolunda mesafe, araç tipi, ağırlık, hacim, yükleme metresi ve güzergâh etkiler. Komple araç çoğu zaman araç başına, parsiyel kullanılan kapasiteye göre fiyatlanır.", "On the road, distance, vehicle type, weight, volume, loading metres and the route matter. A full truck is usually priced per vehicle, groupage by the capacity used.", "公路看距离、车型、重量、体积、装载米和路线。整车通常按车计价，拼车按占用的运力计价。"] },
        { p: ["Denizyolunda FCL çoğu zaman konteyner başına, LCL hacim, ağırlık ve tarifeye göre fiyatlanır. Liman, terminal, evrak ve iç nakliye teklife göre navlunun dışında kalabilir.", "By sea, FCL is usually priced per container and LCL by volume, weight and the tariff. Port, terminal, documentation and inland haulage can sit outside the freight, depending on the quote.", "海运整箱通常按箱计价，拼箱按体积、重量和费率。港口、堆场、单证和内陆运输可能在运费之外，取决于报价。"] },
        { p: ["Havayolunda brüt ağırlık ile hacimsel ağırlık karşılaştırılır; büyük olan ücretlendirilir. Hat, servis, ürün ve ek hizmetler toplamı değiştirir.", "By air, gross weight is compared with volumetric weight and the greater one is charged. The route, the service, the product and extras change the total.", "空运比较毛重和体积重量，取较大者计费。航线、服务、产品和附加项会改变总额。"] },
        { p: ["Teklif için yükleme adresi, teslim adresi, ürün, kap veya palet adedi, ölçüler, brüt ağırlık, istif, Incoterms, hazır tarihi ve özel koşullar paylaşılır.", "A quote needs the loading address, the delivery address, the product, the piece or pallet count, the dimensions, the gross weight, stackability, Incoterms, the ready date and any special conditions.", "询价需要装货地址、交货地址、产品、件数或托盘数、尺寸、毛重、可否堆叠、Incoterms、备妥日期和特殊条件。"] },
        { p: ["TBG Lojistik olarak yurt içi ve uluslararası taşıma talebinde bu bilgileri aynı dosyada toplayıp navlun kalemlerini ayrıştırarak yazarız.", "At TBG Logistics we collect this information on one file for a domestic or international request and write the freight lines separately.", "在 TBG Logistics，我们把国内或国际询价的这些信息收在同一份文件上，并把运费项目分开写。"] }
      ])
  ];
}
