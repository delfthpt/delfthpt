// Dutch texts of the site. The Dutch pages (/nl/...) are the English pages with these texts laid over them:
// everything that is not a text (photos, numbers, addresses of links, the 3D model) comes from src/data.mjs.
// The lab reviewed these texts in December 2026 ("Dutch version of delfthpt.com", a shared document).
//
// - English words on the Dutch pages are written between asterisks, *like this*, and shown in italics:
//   English names of instruments, study programmes, grant schemes and titles. Names of people, places,
//   organisations, brands and missions are written without asterisks.
// - Lists are matched to the English ones by a key: themes, projects, worlds and instruments by `id`, people by
//   their English `name`, photos by their file name, news by the English address of the article and the views
//   of the 3D model by `key`. A list without keys (questions, specs, paragraphs) is given in full, in the same
//   order as in src/data.mjs.
// - A text that is missing here stays English on the Dutch pages, and the build names it in its output.
// - `ui` holds the fixed words of the layout (menu, buttons, headings), with the English words as the key.
// The texts inside the illustrations, the 3D tour, the photo viewer and the contact form messages are in
// public/js (viz.js, tour.js, site.js and contact.js), next to their English versions.

export const site = {
  tagline: 'Wij bootsen de drukken, temperaturen en atmosferen van andere werelden na om te begrijpen hoe planeten ontstaan en zich ontwikkelen.',
  contact: {
    role: 'Universitair docent, hoofdonderzoeker',
    address: [
      'TU Delft, Faculteit Luchtvaart- en Ruimtevaarttechniek',
      'Afdeling Space Engineering',
      'Sectie Planetary Exploration',
      'Gebouw 62, kamer N2.32',
      'Kluyverweg 1, 2629 HS Delft',
    ],
    // The words shown for the topics in the contact form, in the same order as `topics` in src/data.mjs.
    // The form sends the English topic, which the mail service (worker/mail.js) knows.
    form: { topicLabels: ['Algemene vraag', 'Samenwerking', 'Studentproject of vacature', 'Media', 'Overig'] },
  },
};

export const questions = [
  'Hoe is Venus zo anders geworden dan de Aarde?',
  'Wat gebeurt er met gesteente honderd kilometer onder het oppervlak?',
  'Hoe stromen lava’s op werelden die we niet kunnen bezoeken?',
  'Hoe vormen planeten hun kern?',
  'Wat voegen vulkanen toe aan een atmosfeer?',
  'Kunnen andere vloeistoffen dan water blijven bestaan op andere werelden?',
];

// The same order as `intro` in src/data.mjs.
export const intro = [
  'Welkom! In het TU Delft High-Pressure/Temperature Laboratory for Planetary Materials (hogedruk- en hogetemperatuurlaboratorium voor planetaire materialen) onderzoeken we de fysische en chemische processen die planeten, manen en hun inwendige vormgeven. Door extreme omstandigheden in het laboratorium na te bootsen, bestuderen we hoe planetaire materialen zich gedragen onder de drukken, temperaturen en chemische omgevingen die optreden tijdens het ontstaan en de evolutie van planeten.',
  'Ons onderzoek combineert experimentele petrologie, hogetemperatuurgeochemie en materiaalkunde om planetaire differentiatie, smelten en kristallisatie, magmareologie, de kringloop van vluchtige elementen en de wisselwerking tussen het inwendige van planeten en hun atmosferen te bestuderen. Onze experimenten richten zich op fundamentele vragen over de evolutie van rotsplaneten zoals Venus, de Aarde en Mars, en op de materialen en processen die van belang zijn voor ijswerelden en andere hemellichamen.',
  'Op het gebied van materiaalkunde en groene staalproductie onderzoeken we hogetemperatuurprocessen, smelteigenschappen en chemische wisselwerkingen die de productie en verwerking van materialen beïnvloeden. Onze experimentele aanpak helpt de verbanden vast te stellen tussen samenstelling, temperatuur, atmosfeer en materiaalgedrag, en levert fundamentele inzichten op voor de ontwikkeling van duurzamere metallurgische processen.',
  'Het laboratorium brengt gespecialiseerde experimentele faciliteiten samen voor experimenten bij hoge druk en hoge temperatuur, het smelten van materialen onder gecontroleerde atmosfeer en de karakterisering van de thermische en reologische eigenschappen van planetaire materialen. Door experimentele omstandigheden en chemische samenstellingen systematisch te variëren, krijgen we nieuwe inzichten in processen die in het inwendige van planeten niet direct waarneembaar zijn.',
  'Het laboratorium maakt deel uit van de Faculteit Luchtvaart- en Ruimtevaarttechniek van de TU Delft en verbindt fundamenteel experimenteel onderzoek met planetaire exploratie. Onze resultaten helpen waarnemingen van ruimtevaartuigen te interpreteren, modellen van planetaire evolutie te ontwikkelen en ons begrip van werelden buiten de Aarde te vergroten.',
];
export const goal = 'Ons doel is om te begrijpen hoe planetaire materialen zich gedragen onder extreme omstandigheden, en hoe deze processen de werelden vormgeven die we verkennen.';

export const stats = [
  { label: 'druk in de *piston cylinder*-pers' },
  { label: 'sampletemperatuur in de reometer' },
  { label: 'temperatuur in de *Venus Surface Simulator*' },
  { label: 'gasdruk in de *Venus Surface Simulator*' },
];

export const themes = {
  venus: { t: 'Venus: inwendige, oppervlak en atmosfeer',
    d: 'Vulkanische ontgassing, oppervlakteverwering en de kringloop van vluchtige elementen op onze zusterplaneet.',
    long: 'Hoe sterk verweert de hete, corrosieve atmosfeer van Venus het oppervlak, en wat hebben de vulkanen in de loop van de tijd aan die atmosfeer toegevoegd? We bestuderen vulkanische ontgassing, oppervlakteverwering en de kringloop van vluchtige elementen tussen het inwendige, het oppervlak en de atmosfeer van Venus, ter ondersteuning van missies als EnVision, DAVINCI en VERITAS.' },
  differentiation: { t: 'Planetaire differentiatie',
    d: 'Kernvorming, smelten en kristallisatie in rotsplaneten, manen en asteroïden.',
    long: 'Kernvorming, de kristallisatie van magma-oceanen en de verdeling van elementen over metaal, sulfide en silicaat vertellen ons hoe rotsachtige hemellichamen zoals de vroege Aarde, de Maan, Mars, Mercurius en Vesta hun gelaagde inwendige en hun huidige samenstelling hebben gekregen.' },
  rheology: { t: 'Lavareologie en vulkanisme',
    d: 'Hoe gemakkelijk silicaat-, metaal-, zout- en sulfaatsmelten stromen, en wat dat betekent voor vulkanische processen.',
    long: 'De viscositeit van een smelt bepaalt hoe magma opstijgt, uitbarst en zich verspreidt. We meten het stromingsgedrag van silicaatsmelten en van metaal-, slak-, zout- en sulfaatsmelten bij temperaturen tot 1730 °C en onder gecontroleerde atmosferen, en leveren zo gegevens over de beweeglijkheid van magma en over vulkanische processen.' },
  'clouds-theme': { t: 'Wolken en onconventionele vloeistoffen',
    d: 'Zwavelzuurchemie en ionische vloeistoffen die van belang zijn voor de wolken van Venus.',
    long: 'De wolken van Venus bestaan uit geconcentreerd zwavelzuur. We bestuderen de chemie van deze omgeving, waaronder ionische vloeistoffen: zouten die over een groot temperatuurbereik vloeibaar blijven en kunnen ontstaan waar zwavelzuur stikstofhoudende organische verbindingen tegenkomt.',
    link: ['Bekijk het experiment met de wolken van Venus', '/equipment#clouds'] },
  materials: { t: 'Materiaalkunde en groene staalproductie',
    d: 'Smelteigenschappen en hogetemperatuurreacties voor duurzamere metallurgische processen.',
    long: intro[2] },
};

// The names of the projects stay English.
export const projects = {
  venusvolatmos: { funder: 'ERC *Starting Grant*',
    d: '*Volatile Element Cycles on Venus: Implications for the Evolution of Venus’ Greenhouse-Dominated Atmosphere*. Experimenten bij hoge druk en hoge temperatuur en numerieke modellen richten zich op oppervlakteverwering, vulkanische ontgassing en de vroege ontwikkeling van de atmosfeer van Venus.',
    src: 'https://www.tudelft.nl/2023/lr/erc-starting-grant-voor-edgar-steenstra-een-levenslange-droom-van-mij', srcLabel: 'Aankondiging' },
  phosphorus: { name: '*Venus Phosphorus*',
    d: '*Volcanic degassing of phosphorus on Venus and implications for cloud habitability*. Systematische hogetemperatuurexperimenten naar de manier waarop fosfor ontgast uit Venusachtige lava’s, een mogelijke route waarlangs dit element de wolken kan bereiken.',
    srcLabel: 'Subsidiegegevens' },
  atmosphere: { name: '*Venus Atmosphere*',
    d: '*Unravelling Venus’ atmospheric evolution: from laboratory experiments to future missions*. Nieuwe experimenten bij extreme druk en temperatuur richten zich op de samenstelling en dynamiek van de lagere atmosfeer van Venus en de wisselwerking met het rotsachtige oppervlak, ter ondersteuning van toekomstige missies zoals DAVINCI.',
    src: 'https://www.tudelft.nl/2026/lr/nwo-financiering-voor-drie-planeetonderzoeksprojecten', srcLabel: 'Aankondiging' },
  canali: { name: '*Probing Venus’ Unique Evolution Through Experiments on the Formation and Development of Canali Channels*',
    d: 'Investeringssubsidie voor de aanschaf van aanvullende laboratoriumapparatuur, waarmee het ontstaan en de evolutie van de canali op Venus experimenteel worden onderzocht. Dat levert nieuwe inzichten op in vulkanische processen en in de geologische evolutie van de planeet.' },
  zircons: { name: '*Novel Constraints on Reading the Isotope and Trace-Element Signatures of Hadean Zircons*',
    d: 'Onderzoeksproject binnen het interdisciplinaire PRELIFE-consortium, gefinancierd door de Nederlandse Organisatie voor Wetenschappelijk Onderzoek (NWO). Het project combineert experimentele petrologie, geochemie en isotopenanalyse om nieuwe manieren te ontwikkelen voor het interpreteren van de chemische signaturen die in Hadeïsche zirkonen bewaard zijn gebleven. Door de systematiek van sporenelementen en isotopen in deze oeroude mineralen te onderzoeken, wil het project de omstandigheden en de evolutie van de vroegste aardkorst reconstrueren, en zo nieuw inzicht geven in het ontstaan van een bewoonbare vroege Aarde.' },
  steel: { name: '*Green Steelmaking*',
    d: 'Hogetemperatuurprocessen, smelteigenschappen en chemische wisselwerkingen die van belang zijn voor een duurzamere metallurgie.' },
};

export const worlds = {
  venus: { name: 'Venus', d: 'Onze voornaamste focus: vulkanisme, oppervlakteverwering en de uitwisseling van vluchtige stoffen tussen inwendige, oppervlak, atmosfeer en wolken.' },
  earth: { name: 'Aarde', d: 'De vroegste korst en de omstandigheden op de vroege Aarde, afgelezen uit de chemie van Hadeïsche zirkonen.' },
  moon: { name: 'Maan', d: 'Kernvorming en de kristallisatie van de magma-oceaan van de Maan.' },
  mars: { name: 'Mars', d: 'Eerder werk over de samenstelling van de kern en de verarming aan vluchtige elementen in de mantel.' },
  mercury: { name: 'Mercurius', d: 'Differentiatie van een planeet die onder sterk gereduceerde omstandigheden is ontstaan.' },
  asteroid: { name: 'Asteroïden', d: 'Kernvorming in Vesta en het verlies van vluchtige elementen uit gesmolten, metaalrijke planetesimalen.' },
};

// The names stay as they are in src/data.mjs, and so do the links that are not listed here.
export const people = {
  'Dr. Edgar Steenstra': { role: 'Hoofdonderzoeker, universitair docent',
    bio: 'Edgar is universitair docent in de sectie Planetary Exploration van de Technische Universiteit Delft, gespecialiseerd in experimentele geochemie en planetaire evolutie. Het onderzoek van zijn groep gaat over het ontstaan en de differentiatie van rotsplaneten, de chemische evolutie van het inwendige en de atmosferen van planeten, en de processen die Venus, de Maan en de Aarde vormgeven. Met experimenten bij hoge druk en hoge temperatuur bootst zijn groep extreme planetaire omstandigheden na in het laboratorium, om vulkanische processen, de kringloop van vluchtige elementen en planeetvorming te onderzoeken. Hij leidt de ontwikkeling van gespecialiseerde experimentele faciliteiten aan de TU Delft en draagt bij aan de voorbereiding van toekomstige missies voor planetaire exploratie.',
    tags: ['Experimenten bij hoge druk en hoge temperatuur', 'Geochemie', 'EPMA', 'LA-ICP-MS'],
    links: [['Google Scholar', 'https://scholar.google.nl/citations?user=RnRn5XYAAAAJ&hl=nl'], ['TU Delft-profiel', 'https://www.tudelft.nl/staff/e.s.steenstra']] },
  'Anneke Royakkers, MSc': { role: 'Promovendus',
    bio: 'Anneke is eerstejaars promovendus en bestudeert de chemische signaturen in zirkoonmineralen van de vroege Aarde en de vroege Maan. Zo wil ze beter begrijpen hoe smeltsamenstelling, druk, temperatuur en watergehalte de isotopenfractionering in het mineraal zirkoon beïnvloeden, wat nieuwe informatie geeft over de omgeving in het Hadeïcum. Op dit moment onderzoekt ze wanneer zirkoon kristalliseerde in de magma-oceaan van de Maan, om de ouderdom en de evolutie van de vroege Maan beter te begrijpen. Ze voert experimenten uit bij hoge druk en hoge temperatuur en bestudeert de isotopenfractionering van hoofd- en sporenelementen in zirkoon met geavanceerde geochemische technieken.',
    tags: ['Experimenten bij hoge druk en hoge temperatuur', 'Geochemie', 'EPMA-analyses', 'LA-ICP-MS'] },
  'Guus Aerts, MSc': { role: 'Promovendus',
    bio: 'Guus begon in september 2024 aan zijn promotieonderzoek, na zijn bachelor en master aan de Vrije Universiteit Amsterdam. Hij studeerde *Geology & Geochemistry*, met de specialisaties *Petrology* en *Planetary Science*, en schreef zijn scriptie bij prof. dr. Wim van Westrenen. Nu werkt hij in Delft in de groep van dr. Steenstra, waar hij met experimenten bij hoge druk en hoge temperatuur vulkanische processen op Venus bestudeert. Zijn huidige onderzoek richt zich op de vulkanische ontgassing van fosfor, carbonaatsmelten als mogelijke bron van de canali op Venus, en de viscositeit van partiële smelten in de korst van Venus.',
    tags: ['Experimenten bij hoge druk en hoge temperatuur', 'Geochemie', 'EPMA'] },
  'Racheda Melloul, MSc': { role: 'Promovendus',
    bio: 'Racheda is een nieuwe promovendus. Haar werk richt zich op het thermodynamische gedrag van *tramp*-elementen (ongewenste elementen die via schroot in het staal komen) bij de productie van groen staal. Haar project onderzoekt hoe deze elementen zich verdelen over gesmolten staal, slak en damp. Daarvoor combineert ze hogetemperatuurexperimenten, in het laboratorium in Delft en bij een industriële partner, met thermodynamische modellering, ter ondersteuning van duurzamere staalproductie. Zulke gegevens worden ook in de planeetwetenschappen gebruikt, en omgekeerd. Ze studeerde *Materials Science and Engineering* aan de National Polytechnic School in Algiers, gevolgd door een researchmaster *Materials for Energy and Transport* aan de Université Paris-Saclay. Voor haar masterscriptie bij het CNRS werkte ze aan de nanostructurering en experimentele karakterisering van thermo-elektrische legeringen. Sindsdien heeft ze bijgedragen aan internationale R&D-projecten in de metallurgie, bijvoorbeeld over de duurzaamheid en integriteit van materialen en over metaal-metaal- en gas-metaalwisselwerkingen voor industriële decarbonisatie.',
    tags: ['Hogetemperatuurexperimenten', 'Thermodynamische modellering', 'Metallurgie', 'Materiaalkarakterisering'] },
  'Jaap Jorritsma, MSc': { role: 'Promovendus',
    bio: 'Jaap is derdejaars promovendus en onderzoekt experimenteel de zwavelfluxen tussen de korst en de atmosfeer van Venus. In zijn masterscriptie aan de VU bestudeerde hij of ferrovulkanisme op 16 Psyche mogelijk is.',
    tags: ['Experimenten bij hoge druk en hoge temperatuur', 'EPMA-analyse', 'Vulkanisme', 'Verdampingsthermodynamica'] },
  'Dr. Iaroslav Iakubivskyi': { role: 'Postdoctoraal onderzoeker',
    alt: 'Iaroslav Iakubivskyi in een witte labjas, met een omhooggeschoven veiligheidsbril en een ademhalingsmasker om zijn nek, naast een zuurkast met glazen kolven',
    bio: 'Dr. Iaroslav Iakubivskyi is een Oekraïense planeetwetenschapper en ruimtetechnoloog die de chemische parameterruimte voor leven wil uitbreiden: van omgevingen met water naar planetaire omgevingen met uiteenlopende oplosmiddelen. Bij het Tartu Observatorium in Estland werkte hij aan (i) experimenten met het elektrische zonnewindzeil en de plasmarem voor de satellieten ESTCube-2 (gelanceerd in 2023) en FORESAIL-1 (gelanceerd in 2022), en (ii) het OPIC-instrument aan boord van de Comet Interceptor-missie (lancering gepland voor 2028–2029). Van 2022 tot 2026 was hij verbonden aan het MIT, waar hij met Sara Seager werkte aan de Morning Star Missions naar Venus en laboratoriumchemie, instrumenten en veldwerk combineerde. Hij hielp aantonen dat zwavelzuur, waaruit de wolken van Venus bestaan, met stikstofhoudende organische stoffen reageert tot ionische vloeistoffen, een mogelijk oplosmiddel voor leven. Daarnaast ontwikkelde hij de *Venus Cloud Catcher*, werkte hij met de *Autofluorescence Nephelometer* voor de Venussonde van Rocket Lab, en deed hij veldwerk op planetaire analoge locaties, van Kīlauea en Kawah Ijen tot lavatunnels op IJsland en de Azoren. Voor het kunst-wetenschapsproject Proxima Kósmos van het Berggruen Institute ontwierp hij samen met anderen de speculatieve planeet Phaínōterra, en hij gaf een presentatie bij de publieke lancering van het project tijdens het Getty PST Open House in Los Angeles. Nu is hij postdoctoraal onderzoeker aan de TU Delft, waar hij werkt aan de geochemie van het oppervlak en de atmosfeer van Venus en aan planetaire ionische vloeistoffen.',
    tags: ['Wolken van Venus', 'Ionische vloeistoffen', 'Zwavelzuurchemie', 'Moleculaire spectroscopie', 'Elektronenmicroscopie', 'Ruimte-instrumentatie'] },
};

export const instruments = {
  press: { name: '*End-loaded piston cylinder*-pers', short: '*Piston cylinder*-pers', card: 'Tot 3,5 GPa en 1600 °C',
    alt: 'De *end-loaded piston cylinder*-pers met drukmeters en bedieningspaneel',
    cap: 'De *end-loaded piston cylinder*-pers.',
    extra: {
      'run-product-silicate-melt.jpg': { short: 'Silicaatsmelt en gas', alt: 'Geannoteerd elektronenbeeld in grijstinten van een samplecapsule met een afgeronde plas silicaatsmelt en een gasbel',
        cap: 'Elektronenbeeld van een experiment bij 1300 °C en 0,85 GPa (samenstelling OIB+Ca): silicaatsmelt (SM) en gas in de samplecapsule.' },
      'run-product-carbonate-melt.jpg': { short: 'Carbonaatsmelt', alt: 'Geannoteerd elektronenbeeld in grijstinten van een sample met een laag carbonaatsmelt boven silicaatkristallen en holtes met silicaatsmelt',
        cap: 'Elektronenbeeld van een experiment bij 1100 °C en 1,7 GPa (samenstelling OIB+Na): carbonaatsmelt, silicaatsmelt en silicaatkristallen in de samplecapsule.' },
      'run-product-bse.jpg': { short: 'Kristallen in een sample', alt: 'Elektronenmicroscoopbeeld in grijstinten met hoekige kristallen in een fijnkorrelige matrix',
        cap: 'Elektronenmicroscoopbeeld van een experimenteel sample.' },
      'capsule-welder.jpg': { short: 'Capsules dichtlassen', alt: 'Een precisielasapparaat en een stereomicroscoop op een werkbank',
        cap: 'Precisielasapparaat met stereomicroscoop, waarmee de platina samplecapsules voor de *piston cylinder*-pers worden dichtgelast.' },
    },
    specs: [['Tot 3,5 GPa', 'druk'], ['Tot 1600 °C', 'temperatuur']],
    text: 'De *Bristol-type* *end-loaded piston cylinder*-pers is een experimenteel hogedrukapparaat waarmee de fysische en chemische eigenschappen van planetaire materialen worden onderzocht onder omstandigheden zoals die in het inwendige van planeten heersen. Het ontwerp maakt experimenten bij hoge druk en hoge temperatuur mogelijk op geologische materialen, waaronder silicaatgesteenten, mineralen en metaallegeringen, tot 3,5 GPa en 1600 °C. Het systeem is geschikt voor onderzoek naar fase-evenwichten, smeltrelaties, mineraalstabiliteit en de chemische verdeling van elementen onder gecontroleerde druk en temperatuur. Het ondersteunt experimentele studies naar planetaire differentiatie, magmavorming en de evolutie van rotsachtige hemellichamen, waaronder de Aarde, Venus, Mars en het inwendige van planeten in bredere zin. Binnen het laboratorium voor planetaire materialen biedt de pers een experimenteel platform om, afhankelijk van het hemellichaam, omstandigheden van ondiep tot diep in het inwendige na te bootsen en de processen te bepalen die het ontstaan en de evolutie van die hemellichamen sturen.',
    vizTitle: 'Hoe diep brengt de pers ons?',
    vizFallback: 'Bij haar maximum van 3,5 GPa bootst de pers de druk na op zo’n 110 km diepte in de Aarde, ongeveer 280 km diep in Mars en ongeveer halverwege het middelpunt van de Maan.',
    vizNote: 'Diepten zijn bij benadering en volgen eenvoudige modellen van het inwendige van elk hemellichaam. De grenzen tussen de lagen zijn schematisch. De smalle kolom toont het hele hemellichaam van het oppervlak tot het middelpunt, de brede kolom vergroot het deel dat de pers kan bereiken.' },
  rheometer: { name: 'Anton Paar FRS 1800 gasdichte reometer', short: 'Hogetemperatuurreometer', card: 'Tot 1730 °C onder gecontroleerde atmosfeer',
    alt: 'Het Anton Paar FRS 1800-ovenreometersysteem in de veiligheidsbehuizing, naast de besturingscomputer',
    cap: 'De Anton Paar FRS 1800-reometer.',
    specs: [['Tot 1730 °C', 'sampletemperatuur'], ['Rotatie en oscillatie', 'meetmodi'], ['Gasdicht', 'gecontroleerde atmosfeer']],
    text: 'De Anton Paar FRS 1800 is een geavanceerde rotatiereometer voor hoge temperaturen, ontworpen om de viscositeit en de reologische eigenschappen van gesmolten materialen te meten onder een gecontroleerde atmosfeer. Het systeem meet bij sampletemperaturen tot 1730 °C en is daarmee geschikt voor onderzoek naar het stromingsgedrag van silicaatsmelten, waaronder planetaire magma’s, en van metaal-, slak-, zout- en sulfaatsmelten. De reometer kan zowel rotatie- als oscillatiemetingen uitvoeren, zodat de viscositeit en het visco-elastische gedrag van materialen onder uiteenlopende omstandigheden kunnen worden bepaald. Dankzij de gecontroleerde atmosfeer zijn experimenten in gekozen gasomgevingen mogelijk, waarmee de invloed van de samenstelling van de atmosfeer op smelteigenschappen kan worden onderzocht. Binnen het laboratorium voor planetaire materialen wordt de reometer gebruikt om het reologische gedrag van planetaire materialen bij hoge temperaturen te bepalen, met experimentele gegevens over de beweeglijkheid van magma, vulkanische processen en de evolutie van het (ondiepe) inwendige van planeten.',
    vizTitle: 'Hoe stroomt een smelt op een andere wereld?',
    vizFallback: 'De viscositeit bepaalt of een smelt de helling af raast of nauwelijks beweegt. Dezelfde lava stroomt langzamer waar de zwaartekracht zwakker is.',
    vizNote: 'Stroomtijden zijn schattingen voor een laag smelt van 1 m dik op een helling van 1°: laminaire stroming voor taaivloeibare smelten, en de grens die turbulentie stelt voor dunvloeibare. Ze geven alleen de orde van grootte aan, want echte lava koelt onderweg af en wordt taaier. In het instrument wordt de snelheid van de spindel aangepast aan de smelt. Het inzetje houdt één snelheid aan, zodat de gemeten spanning te vergelijken is.' },
  sta: { name: 'Linseis STA HP3 TGA-DSC “*Venus Surface Simulator*”', short: '*Venus Surface Simulator*', card: 'Tot 1200 °C en 150 bar',
    alt: 'De Linseis STA HP3-thermoanalysator op een stenen werkbank, met de gasleidingen en besturingseenheden eronder',
    cap: 'De Linseis STA HP3, de “*Venus Surface Simulator*”.',
    extra: {
      'venus-surface-simulator-vessel.jpg': { short: 'Detail', alt: 'Detailopname van het instrument: een grijs metalen blok met een cilindrische kop waarop een waarschuwingslabel zit',
        cap: 'Detailopname van de *Venus Surface Simulator*. Het label waarschuwt dat al het vocht moet worden verwijderd vóór experimenten met CO₂, vanwege het risico op corrosie.' },
    },
    specs: [['Tot 1200 °C', 'temperatuur'], ['Tot 150 bar', 'druk'], ['TGA en DSC', 'massa en warmtestroom tegelijk']],
    text: 'De LINSEIS STA HP3 is een systeem voor simultane thermische analyse, ontworpen om de thermische eigenschappen en het gedrag van materialen te onderzoeken onder gecontroleerde experimentele omstandigheden, tot 1200 °C en 150 bar. Door thermogravimetrische analyse (TGA) te combineren met differentiële scanningcalorimetrie (DSC) meet het instrument veranderingen in de massa van een sample en in de warmtestroom als functie van temperatuur en tijd. Zo kunnen thermische stabiliteit, ontleding, oxidatie, faseovergangen en endotherme of exotherme reacties worden gekarakteriseerd. Door het hoge temperatuurbereik is het instrument geschikt voor onderzoek aan geologische en planetaire materialen, waaronder mineralen, gesteenten en synthetische analogen, onder een gecontroleerde atmosfeer. De vijandige omstandigheden aan het oppervlak van Venus kunnen zelfs rechtstreeks in de opstelling worden nagebootst. Binnen het laboratorium voor planetaire materialen ondersteunt het instrument studies naar de thermische evolutie en chemische stabiliteit van planetaire materialen, en helpt het processen te bepalen zoals mineraalomzettingen, het vrijkomen van vluchtige stoffen en hogetemperatuurreacties die van belang zijn voor het inwendige en het oppervlak van planeten.',
    vizTitle: 'Welke werelden passen in het instrument?',
    vizFallback: 'Het oppervlak van Venus, met ongeveer 460 °C en 92 bar, ligt ruim binnen het bereik van het instrument, net als de hele lagere atmosfeer tot aan de onderkant van de wolken.',
    vizNote: 'Waarden voor de atmosfeer van Venus zijn bij benadering, naar de *Venus International Reference Atmosphere*. Het gekleurde vlak volgt de opgegeven maxima van het instrument. De as rechts geeft dezelfde drukken in GPa, de eenheid die voor de pers wordt gebruikt: 150 bar is 0,015 GPa.' },
  furnace: { name: 'Carbolite Gero gasmengoven', short: 'Gasmengoven', card: 'CO₂, CO en SO₂ bij gecontroleerde zuurstoffugaciteit (fO₂, *oxygen fugacity*)',
    alt: 'De verticale buisoven van Carbolite Gero bij een raam, met de regelaar ervoor en de gaskast rechts',
    cap: 'De gasmengoven van Carbolite Gero met de regelaar.',
    extra: {
      'wire-loop-samples.jpg': { short: 'Samples aan een draadlus', alt: 'Een dunne draadlus met enkele kleine glasachtige bolletjes', cap: 'Samplebolletjes die aan een draadlus hangen.' },
    },
    specs: [['CO₂, CO, SO₂', 'en inerte gassen'], ['Zuurstoffugaciteit', 'ingesteld met het gasmengsel'], ['Gas-smeltreacties', 'bij hoge temperatuur']],
    text: 'De gasmengoven van Carbolite Gero is een experimenteel hogetemperatuursysteem, ontworpen om het gedrag van planetaire materialen onder een gecontroleerde atmosfeer te onderzoeken. Door nauwkeurige temperatuurregeling te combineren met een geregelde gastoevoer maakt de oven experimenten mogelijk in atmosferen met een op maat gekozen chemische samenstelling en zuurstoffugaciteit (fO₂, *oxygen fugacity*). Afhankelijk van de experimentele opstelling kan het systeem met verschillende gassen werken, waaronder CO₂, CO, SO₂ en inerte gassen. Zo kunnen de effecten van de samenstelling van de atmosfeer en van redoxomstandigheden op smelten, mineraalstabiliteit, oxidatie, reductie en wisselwerkingen tussen gas en smelt worden onderzocht. Binnen het laboratorium voor planetaire materialen ondersteunt de oven experimentele simulaties van omgevingen die van belang zijn voor rotsplaneten, waaronder de CO₂-rijke atmosfeer van Venus. De oven biedt een platform voor onderzoek naar chemische processen bij hoge temperatuur, de stabiliteit van planetaire materialen en wisselwerkingen tussen silicaatsmelten en gecontroleerde gasatmosferen.',
    vizTitle: 'Het gas van een andere wereld mengen',
    vizFallback: 'De verhouding tussen CO₂ en CO in de oven bepaalt hoe oxiderend het gas is. Verschillende mengsels komen overeen met het inwendige van de Maan, Mars of de Aarde.',
    vizNote: 'De zuurstoffugaciteit is berekend voor ideale CO₂–CO-mengsels bij 1 bar, de druk waarbij de oven werkt, en weergegeven ten opzichte van de ijzer-wüstietbuffer (IW) en de kwarts-fayaliet-magnetietbuffer (QFM) bij 1 bar. De drukschuif verplaatst alleen deze twee referentielijnen, naar Frost (1991), om te laten zien hoe ze in een planeet verschuiven. De planetaire bereiken zijn indicatieve waarden uit de literatuur.',
    explain: { t: 'Wat is zuurstoffugaciteit?', p: [
      'Zuurstoffugaciteit (fO₂, *oxygen fugacity*) geeft aan hoeveel zuurstof beschikbaar is om te reageren, uitgedrukt als de druk die zuurstofgas zou hebben in evenwicht met het materiaal. Ze bepaalt bijvoorbeeld of ijzer voorkomt als metaal, als FeO of als Fe₂O₃.',
      'In een gas bepaalt het mengsel haar rechtstreeks: hier de verhouding tussen CO₂ en CO. Een smelt neemt de waarde van het omringende gas over en legt die vast in de verhouding tussen Fe²⁺ en Fe³⁺. In vaste stoffen leggen reacties tussen mineralen haar vast, zoals ijzer met wüstiet (IW) of kwarts en fayaliet met magnetiet (QFM). Daarom dienen deze combinaties van mineralen als referentielijnen.',
    ] } },
};

export const clouds = {
  text: [
    'Tussen ongeveer 48 en 70 km boven het oppervlak is Venus gehuld in wolken van geconcentreerd zwavelzuur. Rond 55 km zijn temperatuur en druk vergelijkbaar met die aan het aardoppervlak, wat deze laag tot een belangrijk doel maakt voor toekomstige atmosfeersondes.',
    'Laboratoriumexperimenten hebben aangetoond dat zwavelzuur stikstofhoudende organische verbindingen kan oplossen en, zodra het overtollige zuur verdampt, een ionische vloeistof achterlaat: een zout dat over een groot temperatuurbereik vloeibaar blijft en nauwelijks verdampt. In het laboratorium testen we zulke vloeistoffen onder omstandigheden die van belang zijn voor de wolken van Venus.',
    'Wat gebeurt er als zo’n vloeistof met water in aanraking komt? Experimenten en simulaties laten zien dat een ionische vloeistof op basis van waterstofsulfaat gelijkmatig water opneemt tot er ongeveer drie watermoleculen per ionenpaar zijn. Bij meer water lost ze niet zomaar op: ze vormt aggregaten van ongeveer 10 nanometer groot die in het water blijven bestaan (Iakubivskyi et al. 2025).',
  ],
  photo: { alt: 'Een hoopje roestkleurige grond met donkere, glanzende druppels aan de rand',
    cap: 'Druppels van een ionische vloeistof op gesimuleerde Marsbodem.' },
  fallback: 'De wolkenlagen van Venus liggen tussen ongeveer 48 en 70 km hoogte, van ongeveer 90 °C aan de onderkant tot ongeveer −40 °C aan de bovenkant.',
  note: 'Waarden voor de atmosfeer zijn bij benadering, naar de *Venus International Reference Atmosphere*. De reeks druppels rechts toont een laboratoriumproces en loopt vanzelf: ze hangt niet af van de hoogte die met de schuif is gekozen. Agrawal et al. (2025) beschrijven het voor omstandigheden van ongeveer 27 °C bij 10⁻⁷ atm tot 80–200 °C bij 0,01 atm.',
};

export const facilities = {
  title: 'Samplevoorbereiding, gedeelde faciliteiten en eigen fabricage',
  lead: 'Experimenten vragen meer dan de hoofdinstrumenten. Samples worden aan onze eigen werkbank voorbereid en opgeslagen, en geanalyseerd met de gedeelde instrumenten van de faculteit. Onderdelen op maat maken we zelf.',
  photo: { alt: 'Een laboratoriumwerkbank met een droogoven, een stereomicroscoop en twee hoge opbergkasten',
    cap: 'De werkbank voor samplevoorbereiding, met een droogoven, een stereomicroscoop, exsiccatoren en sampleopslag.' },
  groups: [
    { t: 'Samplevoorbereiding', d: 'Een stereomicroscoop, een droogoven, exsiccatoren en droge opslag voor uitgangsmaterialen en afgeronde experimenten. Platina samplecapsules voor de pers worden onder een microscoop dichtgelast met een precisielasapparaat.' },
    { t: 'Analyse in gedeelde faciliteiten', d: 'Ramanspectroscopie, fouriertransformatie-infraroodspectroscopie (FTIR) en scanning-elektronenmicroscopie (SEM), naast algemene technieken zoals röntgendiffractie, thermische analyse en optische en confocale microscopie.' },
    { t: 'Eigen fabricage', d: 'Een groot 3D-printlaboratorium en een werkplaats voor machineonderdelen en mallen, zodat onderdelen op maat voor de experimenten ter plekke kunnen worden ontworpen en gemaakt.' },
  ],
  links: [
    ['Vliegtuighal (DASML) van de Faculteit Luchtvaart- en Ruimtevaarttechniek', 'https://www.tudelft.nl/lr/organisatie/afdelingen/dasml'],
    ['Material Physics Lab', 'https://www.tudelft.nl/lr/organisatie/afdelingen/aerospace-structures-and-materials/novel-aerospace-materials/facilities/material-physics-lab'],
  ],
};

// By the English address of the article. `url` is the Dutch version of the article, where there is one.
export const news = {
  'https://www.tudelft.nl/en/2026/lr/nwo-funding-for-three-planetary-science-projects': { date: 'februari 2026', t: 'NWO-financiering voor onderzoek naar de lagere atmosfeer van Venus',
    url: 'https://www.tudelft.nl/2026/lr/nwo-financiering-voor-drie-planeetonderzoeksprojecten',
    d: 'Een van de drie planeetonderzoeksprojecten die NWO financiert via het programma Gebruik van ruimte-infrastructuur voor aardobservatie- en planeetonderzoek (GO).' },
  'https://delta.tudelft.nl/en/article/130-kilometers-deep-into-the-earths-crust-in-a-new-laboratory-in-delft': { date: 'december 2025', t: 'Delta bezoekt het nieuwe planetaire laboratorium',
    url: 'https://delta.tudelft.nl/article/130-kilometer-diep-de-aardkorst-in-in-een-nieuw-lab-in-delft',
    d: 'Het universiteitsblad bericht over het pas geopende laboratorium met de pers, de reometer en de gasmengopstelling.' },
  'https://tudelft.nl/en/staff/e.s.steenstra': { date: 'maart 2025', t: 'Vening Meinesz Prijs voor Edgar Steenstra',
    url: 'https://www.tudelft.nl/staff/e.s.steenstra',
    d: 'Toegekend voor onderzoek naar het ontstaan en de evolutie van planeten, in het bijzonder Venus en de Maan.' },
  'https://tudelft.nl/en/2023/lr/erc-starting-grant-for-edgar-steenstra-a-lifelong-dream-of-mine': { date: 'september 2023', t: 'ERC *Starting Grant* voor het project VenusVolAtmos',
    url: 'https://www.tudelft.nl/2023/lr/erc-starting-grant-voor-edgar-steenstra-een-levenslange-droom-van-mij',
    d: 'Een vijfjarige subsidie van de Europese Onderzoeksraad om de kringlopen van vluchtige elementen op Venus te bestuderen.' },
};

export const gallery = {
  'piston-cylinder-press.jpg': { alt: instruments.press.alt, cap: '*End-loaded piston cylinder*-pers' },
  'rheometer-frs1800.jpg': { alt: instruments.rheometer.alt, cap: 'Anton Paar FRS 1800-reometer' },
  'venus-surface-simulator.jpg': { alt: instruments.sta.alt, cap: '*Venus Surface Simulator*' },
  'venus-surface-simulator-vessel.jpg': { alt: instruments.sta.extra['venus-surface-simulator-vessel.jpg'].alt, cap: '*Venus Surface Simulator*, detail' },
  'gas-mixing-furnace.jpg': { alt: instruments.furnace.alt, cap: 'Gasmengoven van Carbolite Gero' },
  'sample-preparation-bench.jpg': { alt: facilities.photo.alt, cap: 'Werkbank voor samplevoorbereiding' },
  'capsule-welder.jpg': { alt: instruments.press.extra['capsule-welder.jpg'].alt, cap: 'Dichtlassen van platina samplecapsules' },
  'wire-loop-samples.jpg': { alt: instruments.furnace.extra['wire-loop-samples.jpg'].alt, cap: 'Samplebolletjes aan een draadlus' },
  'run-product-carbonate-melt.jpg': { alt: instruments.press.extra['run-product-carbonate-melt.jpg'].alt, cap: 'Elektronenbeeld: carbonaat- en silicaatsmelt' },
  'run-product-silicate-melt.jpg': { alt: instruments.press.extra['run-product-silicate-melt.jpg'].alt, cap: 'Elektronenbeeld: silicaatsmelt en gas' },
  'run-product-bse.jpg': { alt: instruments.press.extra['run-product-bse.jpg'].alt, cap: 'Elektronenmicroscoopbeeld van een sample' },
  'ionic-liquid-mars-soil.jpg': { alt: clouds.photo.alt, cap: 'Ionische vloeistof op gesimuleerde Marsbodem' },
};

export const scan = {
  title: 'Het laboratorium in 3D',
  alt: '3D-scan van het laboratorium, schuin van boven gezien, met de werkbanken langs de muren en het werkeiland in het midden',
  hint: { mouse: 'Sleep om het model te draaien. Klik erop en scrol om te zoomen, en dubbelklik op een plek om die van dichtbij te bekijken.',
    touch: 'Veeg opzij om het model te draaien, knijp om te zoomen en tik twee keer op een plek om die van dichtbij te bekijken.' },
  views: {
    overview: { name: 'Overzicht',
      text: 'Een 3D-scan van het laboratorium. Het gescande deel van de ruimte meet ongeveer 6,5 bij 7 meter, en elk vak van het raster is één meter. Het plafond is weggelaten en de muren die het dichtst bij u staan zijn verborgen, zodat u naar binnen kunt kijken.' },
    plan: { name: 'Van boven',
      text: 'De ruimte recht van boven gezien. De ramen zitten onderaan en de deur bovenaan. Het werkeiland met de pers staat in het midden, de andere instrumenten staan langs de muren.' },
    press: { name: instruments.press.short, alt: instruments.press.alt, more: 'Meer over de pers',
      text: 'De pers staat aan het eind van het werkeiland in het midden van de ruimte: een blauw frame op stalen kolommen, met de hoge witte kast voor de meters en de bediening ernaast. Ze perst en verhit een sample tot omstandigheden zoals in het inwendige van een planeet: maximaal 3,5 GPa en 1600 °C.' },
    rheometer: { name: 'Reometer', alt: instruments.rheometer.alt, more: 'Meer over de reometer',
      text: 'De reometer staat bij de ramen in een veiligheidsbehuizing van gaas, naast het bureau met de besturingscomputer. Hij meet hoe gemakkelijk een smelt stroomt, bij temperaturen tot 1730 °C en in een gekozen gas.' },
    sta: { name: instruments.sta.short, alt: instruments.sta.alt, more: 'Meer over de *Venus Surface Simulator*',
      text: 'De *Venus Surface Simulator* staat op de tafel tegen de muur, met de besturingseenheden en gasleidingen eronder. Hij weegt een sample en volgt de warmtestroom in heet, dicht gas, tot 1200 °C en 150 bar. De omstandigheden aan het oppervlak van Venus liggen ruim binnen dat bereik.' },
    furnace: { name: instruments.furnace.short, alt: instruments.furnace.alt, more: 'Meer over de oven',
      text: 'De gasmengoven is de donkere toren bij de ramen, met de regelaar ervoor en de gaskast ernaast. Samples worden verhit in een stromend mengsel van gassen zoals CO₂, CO en SO₂, dat bepaalt hoeveel zuurstof voor ze beschikbaar is.' },
    prep: { name: 'Samplevoorbereiding', alt: facilities.photo.alt, more: 'Meer over samplevoorbereiding',
      text: 'De werkbank waar samples worden voorbereid en opgeslagen: een droogoven, een stereomicroscoop en de exsiccatorkasten die uitgangsmaterialen en afgeronde experimenten droog houden.' },
  },
};

export const funders = [
  'Europese Onderzoeksraad (ERC *Starting Grant* VenusVolAtmos)',
  'Nederlandse Organisatie voor Wetenschappelijk Onderzoek NWO (programma’s M-Invest, XS en GO)',
  'Nationale Wetenschapsagenda (NWA)',
  'Materials innovation institute (M2i)',
];

export const euStatement = 'Gefinancierd door de Europese Unie. De hier geuite ideeën en meningen komen echter uitsluitend voor rekening van de auteur(s) en geven niet noodzakelijkerwijs de ideeën of meningen van de Europese Unie of het Uitvoerend Agentschap Europese Onderzoeksraad weer. Noch de Europese Unie, noch de steunverlenende autoriteit kan ervoor aansprakelijk worden gesteld.';

// By the English name in src/data.mjs.
export const funderLogos = {
  'Dutch Research Council (NWO)': { name: 'Nederlandse Organisatie voor Wetenschappelijk Onderzoek (NWO)', url: 'https://www.nwo.nl/' },
  'Funded by the European Union: European Research Council (ERC)': { name: 'Gefinancierd door de Europese Unie: Europese Onderzoeksraad (ERC)', lines: ['Gefinancierd door', 'de Europese Unie'],
    pair: { name: 'Europese Onderzoeksraad' } },
  'Dutch Research Agenda (NWA)': { name: 'Nationale Wetenschapsagenda (NWA)', url: 'https://www.nwo.nl/onderzoeksprogrammas/nationale-wetenschapsagenda-nwa' },
};

// The fixed words of the layout in build.mjs, with the English words as the key. Words in braces, such as {n},
// are filled in by the build.
// Long words that may have to break in a narrow box on a phone (a heading on a card, a caption, a label), with
// their break points marked by |. The build puts an invisible break point there (a soft hyphen); a hyphen shows
// only when the word is actually broken. A word with a capital letter is found the same way.
export const breaks = [
  'hogetemperatuur|reometer', 'hogetemperatuur|experimenten', 'hogetemperatuur|laboratorium', 'sample|temperatuur',
  'carbonaat|smelt', 'silicaat|smelt', 'zuurstof|fugaciteit', 'sample|voorbereiding', 'sample|bolletjes',
  'elektronen|microscoop|beeld', 'elektronen|microscopie', 'materiaal|karakterisering', 'verdampings|thermodynamica',
  'zwavelzuur|chemie', 'stereo|microscoop', 'onderzoeks|thema’s',
];

export const ui = {
  // menu, header and footer
  Home: 'Home',
  Research: 'Onderzoek',
  Equipment: 'Apparatuur',
  People: 'Team',
  Publications: 'Publicaties',
  News: 'Nieuws',
  'Virtual tour': 'Virtuele tour',
  Contact: 'Contact',
  Menu: 'Menu',
  Main: 'Hoofdmenu',
  'Skip to content': 'Naar de inhoud',
  'Choose language': 'Taal',
  Site: 'Site',
  'Send us a message': 'Stuur ons een bericht',
  'Maintained by the lab team. No cookies, no tracking.': 'Onderhouden door het labteam. Geen cookies, geen tracking.',
  Funders: 'Financiers',
  'A banded planet under a field of stars, with the name of the laboratory': 'Een gestreepte planeet onder een sterrenhemel, met de naam van het laboratorium',
  'interactive illustration': 'interactieve illustratie',
  'Review mode: yellow marks show what the lab still needs to confirm or fill in.': 'Reviewmodus: gele markeringen tonen wat het lab nog moet bevestigen of aanvullen.',
  'Turn off': 'Uitzetten',

  // home page
  'The TU Delft High-Pressure/Temperature Laboratory for Planetary Materials recreates the interiors, surfaces and atmospheres of planets and moons in the laboratory.':
    'Het TU Delft High-Pressure/Temperature Laboratory for Planetary Materials bootst het inwendige, de oppervlakken en de atmosferen van planeten en manen na in het laboratorium.',
  'Explore the equipment': 'Bekijk de apparatuur',
  'Our research': 'Ons onderzoek',
  Welcome: 'Welkom',
  'Extreme conditions, made in Delft': 'Extreme omstandigheden, gemaakt in Delft',
  'More about our research': 'Meer over ons onderzoek',
  'What we work on': 'Waar we aan werken',
  'Funded projects': 'Gefinancierde projecten',
  'The ERC, NWO, NWA and M2i projects behind this research.': 'De ERC-, NWO-, NWA- en M2i-projecten achter dit onderzoek.',
  Worlds: 'Werelden',
  'From the laboratory to other planets': 'Van het laboratorium naar andere planeten',
  'One set of instruments, many destinations. The same experiment means something different on each body, because gravity, composition and atmosphere all change the answer.':
    'Eén set instrumenten, veel bestemmingen. Hetzelfde experiment betekent op elk hemellichaam iets anders, omdat zwaartekracht, samenstelling en atmosfeer allemaal de uitkomst beïnvloeden.',
  'The instruments': 'De instrumenten',
  Latest: 'Laatste nieuws',
  'All news': 'Al het nieuws',
  'Work with us': 'Werk met ons samen',
  'For questions about the laboratory, collaborations or student projects, please get in touch.': 'Neem contact met ons op voor vragen over het laboratorium, samenwerkingen of studentprojecten.',

  // research page
  'Research themes and funded projects of the {name}: Venus, planetary differentiation, lava rheology, cloud chemistry and green steelmaking.':
    'Onderzoeksthema’s en gefinancierde projecten van het {name}: Venus, planetaire differentiatie, lavareologie, wolkenchemie en groene staalproductie.',
  'How planets work, tested in the laboratory': 'Hoe planeten werken, getest in het laboratorium',
  Themes: 'Thema’s',
  'Research themes': 'Onderzoeksthema’s',
  'See the experiments': 'Bekijk de experimenten',
  'How each instrument maps onto the interior, surface or atmosphere of another world.': 'Hoe elk instrument aansluit bij het inwendige, het oppervlak of de atmosfeer van een andere wereld.',
  Funding: 'Financiering',
  Projects: 'Projecten',
  'Read more': 'Lees meer',
  'Project description coming soon.': 'Projectbeschrijving volgt binnenkort.',
  'Bodies we study': 'Hemellichamen die we bestuderen',
  'See how the experiments map onto each world': 'Bekijk hoe de experimenten aansluiten bij elke wereld',

  // equipment page
  'The instruments of the {name} and what they simulate: a piston cylinder press, a high-temperature rheometer, the Venus Surface Simulator and a gas-mixing furnace.':
    'De instrumenten van het {name} en wat ze nabootsen: een *piston cylinder*-pers, een hogetemperatuurreometer, de *Venus Surface Simulator* en een gasmengoven.',
  'Equipment and experiments': 'Apparatuur en experimenten',
  'A solar system of conditions in one laboratory': 'Een zonnestelsel aan omstandigheden in één laboratorium',
  'Each instrument recreates one part of a planet: the pressure of its interior, the flow of its lavas, the heat and weight of its atmosphere, or the chemistry of its gases. Each illustration plays by itself. Use the controls under it to see which world an experiment corresponds to, and press Play to let it run again.':
    'Elk instrument bootst één deel van een planeet na: de druk in het inwendige, de stroming van de lava’s, de hitte en het gewicht van de atmosfeer, of de chemie van de gassen. Elke illustratie loopt vanzelf. Gebruik de knoppen en schuiven eronder om te zien met welke wereld een experiment overeenkomt, en druk op Afspelen om de illustratie opnieuw te laten lopen.',
  'On this page': 'Op deze pagina',
  'Venus clouds': 'Wolken van Venus',
  'Shared facilities': 'Gedeelde faciliteiten',
  'Find it in the 3D model of the laboratory →': 'Bekijk het in het 3D-model van het laboratorium →',
  'Photo coming soon': 'Foto volgt binnenkort',
  'Beyond rock': 'Voorbij gesteente',
  'The clouds of Venus and ionic liquids': 'De wolken van Venus en ionische vloeistoffen',
  'Inside the clouds of Venus': 'In de wolken van Venus',
  'Around the instruments': 'Rondom de instrumenten',
  'More about these facilities:': 'Meer over deze faciliteiten:',
  'Find the preparation bench in the 3D model of the laboratory →': 'Bekijk de werkbank voor samplevoorbereiding in het 3D-model van het laboratorium →',

  // people page
  'The team of the {name}, led by Dr. Edgar Steenstra.': 'Het team van het {name}, onder leiding van dr. Edgar Steenstra.',
  'The team': 'Het team',
  'We are a young but fast-growing team with members at every career stage: experimentalists, geochemists, materials scientists and planetary scientists at the Faculty of Aerospace Engineering of TU Delft.':
    'Wij zijn een jong maar snelgroeiend team met leden in elke fase van hun loopbaan: experimentatoren, geochemici, materiaalkundigen en planeetwetenschappers aan de Faculteit Luchtvaart- en Ruimtevaarttechniek van de TU Delft.',
  Expertise: 'Expertise',
  'Send a message': 'Stuur een bericht',
  'Portrait of {name}': 'Portret van {name}',
  'Bio coming soon.': 'Biografie volgt binnenkort.',
  'Join the lab': 'Kom bij het lab',
  'For questions about student projects, positions or collaborations, please write to us through the contact form.': 'Voor vragen over studentprojecten, vacatures of samenwerkingen kunt u ons schrijven via het contactformulier.',
  'Contact form': 'Contactformulier',

  // publications page
  'Publications of the {name} and earlier work by its members.': 'Publicaties van het {name} en eerder werk van de leden.',
  'Papers from the laboratory, followed by selected earlier work of lab members.': 'Artikelen uit het laboratorium, gevolgd door een selectie van eerder werk van de leden van het lab.',
  'Group publications': 'Publicaties van de groep',
  'under review': 'in beoordeling',
  'Earlier work by Edgar Steenstra': 'Eerder werk van Edgar Steenstra',
  'Compiled from public university profiles and the publishers’ records. A complete and current list is on':
    'Samengesteld uit openbare universiteitsprofielen en de gegevens van de uitgevers. Een volledige en actuele lijst staat op',
  'Venus clouds and ionic liquids': 'Wolken van Venus en ionische vloeistoffen',
  'Work by Iaroslav Iakubivskyi and co-authors. His complete list is on': 'Werk van Iaroslav Iakubivskyi en coauteurs. Zijn volledige lijst staat op',
  'Space missions, instruments and field analogues': 'Ruimtemissies, instrumenten en analoge veldlocaties',
  'Earlier work by Iaroslav Iakubivskyi and co-authors, from the Comet Interceptor mission to electric solar wind sails and nanospacecraft.':
    'Eerder werk van Iaroslav Iakubivskyi en coauteurs, van de Comet Interceptor-missie tot elektrische zonnewindzeilen en nanosatellieten.',
  'Show all {n} papers': 'Alle {n} artikelen tonen',
  'Show fewer': 'Minder tonen',
  '{n} papers, scroll to see all': '{n} artikelen, scrol om alles te zien',
  // a note after "et al." in a list of authors
  '{n} authors': '{n} auteurs',
  '{n} authors, including {name}': '{n} auteurs, onder wie {name}',

  // news page
  'News from the {name}.': 'Nieuws van het {name}.',
  'Announcements and coverage of the laboratory.': 'Aankondigingen en berichtgeving over het laboratorium.',

  // virtual tour page
  'A 3D scan of the {name}: turn the model of the laboratory and find its instruments.': 'Een 3D-scan van het {name}: draai het model van het laboratorium en zoek de instrumenten op.',
  'Step inside the laboratory': 'Stap binnen in het laboratorium',
  'Turn a 3D scan of the laboratory, zoom in, and find the instruments. Press Play for a short tour.': 'Draai een 3D-scan van het laboratorium, zoom in en zoek de instrumenten op. Druk op Afspelen voor een korte tour.',
  'Views of the laboratory': 'Aanzichten van het laboratorium',
  'In the lab': 'In het lab',

  // contact page
  'Contact form and address of the {name} at the Faculty of Aerospace Engineering, TU Delft.': 'Contactformulier en adres van het {name} aan de Faculteit Luchtvaart- en Ruimtevaarttechniek van de TU Delft.',
  'Get in touch': 'Neem contact op',
  'Questions about the laboratory, collaborations or student projects are welcome.': 'Vragen over het laboratorium, samenwerkingen of studentprojecten zijn welkom.',
  'Your message goes by email to the lab team: {names}. You can also send it to one of them only. Whoever receives it will answer by email.':
    'Uw bericht gaat per e-mail naar het labteam: {names}. U kunt het ook alleen naar één van hen sturen. Wie het ontvangt, antwoordt per e-mail.',
  and: 'en',
  To: 'Aan',
  'The whole lab team': 'Het hele labteam',
  'Your name': 'Uw naam',
  'Your email address': 'Uw e-mailadres',
  Topic: 'Onderwerp',
  Message: 'Bericht',
  'Leave this field empty': 'Laat dit veld leeg',
  'Send message': 'Bericht versturen',
  'Your message is sent by email and is not stored on this website. A message for one person goes to that person only. If that mailbox cannot be reached, it goes to the rest of the team instead.':
    'Uw bericht wordt per e-mail verstuurd en niet op deze website opgeslagen. Een bericht voor één persoon gaat alleen naar die persoon. Als die mailbox niet bereikbaar is, gaat het naar de rest van het team.',
  'Message sent': 'Bericht verstuurd',
  'Thank you. Your message is on its way to the lab team, and one of us will answer by email.': 'Bedankt. Uw bericht is onderweg naar het labteam, en een van ons antwoordt per e-mail.',
  'The form needs JavaScript. You can also write to': 'Het formulier heeft JavaScript nodig. U kunt ook schrijven naar',
  'Show on a map': 'Toon op de kaart',
  Acknowledgements: 'Dankwoord',
  'The experimental facilities and research have been supported by:': 'De experimentele faciliteiten en het onderzoek zijn mogelijk gemaakt met steun van:',

  // page not found
  'Page not found': 'Pagina niet gevonden',
  'Page not found.': 'Pagina niet gevonden.',
  'This page is not here': 'Deze pagina bestaat niet',
  'The page you are looking for does not exist.': 'De pagina die u zoekt bestaat niet.',
  'Back to the home page': 'Terug naar de homepage',
};
