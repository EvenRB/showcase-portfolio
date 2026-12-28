// Content for the AI course for teachers (/ki-kurs/ and /ki-kurs/en/).
// Prompt-wash markup: [[text|reason]] = personal data, {{text|reason}} = harmless.

export type Locale = 'nb' | 'en';
export type Domain = 'engage' | 'create' | 'manage' | 'shape';
export type AiActAnswer = 'forbidden' | 'highrisk' | 'transparency' | 'none';

interface Titled { title: string; text: string }
interface Link { title: string; note: string; url?: string }
interface WashCase { title: string; text: string; washed: string }

export interface Course {
  meta: { title: string; description: string };
  nav: { home: string; label: string; items: { href: string; label: string }[]; langLabel: string; skip: string };
  hero: { title: string; lead: string; washIntro: string };
  wash: { found: string; of: string; done: string; showWashed: string; hint: string };
  heroCase: WashCase;
  packages: { heading: string; list: { name: string; who: string; goal: string }[]; goalLabel: string; whoLabel: string };
  minutes: string;
  p1: {
    myth: Titled & { min: number; myth: string; fact: string; right: string; wrong: string; score: string; items: { claim: string; isFact: boolean; why: string }[] };
    wash: Titled & { min: number; cases: WashCase[] };
    levels: Titled & { rows: { level: string; advice: string; discuss: string }[]; cols: [string, string, string] };
    card: Titled & { heading: string; rules: string[]; print: string };
  };
  p2: {
    duel: Titled & { min: number; pupil: string; reply: string; sample: string; sides: { name: string; prompt: string; pupil: string; reply: string; effect: string }[] };
    redesign: Titled & { min: number; taskLabel: string; taskPlaceholder: string; pick: string; planTitle: string; empty: string; options: { label: string; step: string }[]; copy: string };
    sift: Titled & { min: number; sampleLabel: string; sample: string; steps: { name: string; todo: string; reveal: string }[]; revealLabel: string };
    recipes: Titled & { copy: string; copied: string; items: { name: string; use: string; prompt: string }[] };
  };
  p3: {
    sort: Titled & { min: number; choose: string; right: string; wrong: string; domains: { id: Domain; name: string; text: string }[]; items: { text: string; answer: Domain; why: string }[] };
    act: Titled & { min: number; right: string; wrong: string; answers: { id: AiActAnswer; name: string }[]; items: { text: string; answer: AiActAnswer; why: string }[] };
    poster: Titled & { heading: string; rules: string[]; print: string };
  };
  models: {
    heading: string; list: Titled[];
    planner: Titled & { start: string; length: string; intro: string; round: string; time: string; group: string; end: string; stations: [string, string, string] };
  };
  rules: { heading: string; lead: string; cols: { name: string; status: string; items: string[] }[]; timeline: Titled; dates: { date: string; text: string; place: string }[]; norway: string };
  sources: { heading: string; checked: string; list: Link[]; disclaimer: string };
}

const url = {
  gov: 'https://www.regjeringen.no/no/aktuelt/kunstig-intelligens-skal-i-all-hovedsak-ikke-brukes-i-barneskolen/id3166807/',
  udirLevels: 'https://www.udir.no/kvalitet-og-kompetanse/digitalisering-skole/kunstig-intelligens-i-skolen/kommer-nye-rad-om-bruk-av-kunstig-intelligens-pa-ulike-trinn/',
  udirLearn: 'https://www.udir.no/kvalitet-og-kompetanse/digitalisering-skole/kunstig-intelligens-i-skolen/Utvikle_elevenes_kompetanse/',
  udirSafe: 'https://www.udir.no/kvalitet-og-kompetanse/digitalisering-skole/kunstig-intelligens-i-skolen/eksempler-fra-praksis/',
  udirAssess: 'https://www.udir.no/kvalitet-og-kompetanse/digitalisering-skole/kunstig-intelligens-i-skolen/ki-vurdering/',
  ks: 'https://www.ks.no/fagomrader/digitalisering/skolesec/nasjonal-dpia-for-kunstig-intelligens/',
  omnibus: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
  hearing: 'https://www.regjeringen.no/no/dokumenter/horing-eus-ki-omnibus/id3181463/',
  ailit: 'https://ailiteracyframework.org/',
  oecd: 'https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html',
};

const nb: Course = {
  meta: {
    title: 'KI-opplæring for lærere',
    description: 'Tre kurspakker om KI i skolen, med øvelser, maler, sjekklister og en oversikt over hva som er lov, anbefaling og meninger.',
  },
  nav: {
    home: 'Portefølje', label: 'Innhold på siden', langLabel: 'Språk', skip: 'Hopp til innholdet',
    items: [
      { href: '#pakker', label: 'Kurspakker' },
      { href: '#gjennomforing', label: 'Gjennomføring' },
      { href: '#regelverk', label: 'Regelverk' },
      { href: '#kilder', label: 'Kilder' },
    ],
  },
  hero: {
    title: 'KI-opplæring for lærere',
    lead: 'Tre kurspakker for hele kollegiet, faglærere og ressurslærere. Øvelsene gjøres rett på siden, alene eller på storskjerm.',
    washIntro: 'Prøv med en gang: En lærer er i ferd med å lime dette inn i en KI-tjeneste. Trykk på det som må bort.',
  },
  wash: {
    found: 'Fjernet', of: 'av',
    done: 'Alt er fjernet. Husk at vasking ikke gjør et verktøy godkjent: Bruk bare tjenester skoleeier har vurdert.',
    showWashed: 'Vis en trygg versjon',
    hint: 'Noen av de understrekede ordene er ufarlige.',
  },
  heroCase: {
    title: 'Hjelp til tilbakemelding',
    text: 'Skriv en tilbakemelding til [[Emma Lund|Navn identifiserer eleven direkte.]] i [[9B|Klasse og trinn snevrer inn hvem det gjelder.]] på {{en fagtekst om celler|Oppgavetypen sier ingenting om hvem eleven er.}}. Hun har [[dysleksi|Helseopplysning. Dette er en særlig kategori av personopplysninger.]] og har vært [[mye borte i høst|Fravær sammen med andre detaljer kan peke ut eleven.]]. Teksten har {{god struktur|En faglig vurdering uten kobling til en person er grei.}}, men {{få fagbegreper|En faglig vurdering uten kobling til en person er grei.}}.',
    washed: 'Skriv et forslag til tilbakemelding på en fagtekst om celler, ungdomstrinnet. Teksten har god struktur, men få fagbegreper. Bruk korte setninger og enkelt språk.',
  },
  packages: {
    heading: 'Velg kurspakke', goalLabel: 'Mål', whoLabel: 'Passer for',
    list: [
      { name: 'Trygg oppstart og regelverk', who: 'Alle lærere, skoleledere og nybegynnere som ønsker klare rammer.', goal: 'Forstå hva generativ KI er, kjenne de nasjonale føringene for trinnet ditt og ta vare på personvernet i hverdagen.' },
      { name: 'KI som læringsassistent og vurdering', who: 'Faglærere på ungdomstrinnet og i videregående.', goal: 'Bruke KI som læringsassistent i stedet for svarmaskin, og lage vurderingsformer som viser elevens egen tenkning.' },
      { name: 'KI-kompetanse og teknologiforståelse', who: 'Ressurslærere, IKT-ansvarlige og lærere i norsk og samfunnsfag på ungdomstrinnet og i videregående.', goal: 'Forstå og undervise i KI som teknologi og samfunnsfaktor, med utgangspunkt i AILit-rammeverket.' },
    ],
  },
  minutes: 'min',
  p1: {
    myth: {
      title: 'Myte eller fakta?', min: 10, text: 'Ta stilling til påstandene. I plenum kan dere stemme anonymt i Mentimeter eller Kahoot først, og så åpne svaret her.',
      myth: 'Myte', fact: 'Fakta', right: 'Riktig.', wrong: 'Ikke helt.', score: 'riktige',
      items: [
        { claim: 'Når jeg har fjernet navnet på eleven, er teksten anonym.', isFact: false, why: 'Klasse, diagnose, fravær og hendelser kan til sammen peke ut eleven. Da er det fortsatt personopplysninger.' },
        { claim: 'En språkmodell slår opp svaret i en database.', isFact: false, why: 'Den beregner sannsynlig tekst. Derfor kan den lage overbevisende feil og kilder som ikke finnes, ofte kalt hallusinasjoner.' },
        { claim: 'Skoleeier er behandlingsansvarlig når skolen bruker et KI-verktøy med elevdata.', isFact: true, why: 'Skoleeier må ha behandlingsgrunnlag og databehandleravtale, og må vurdere om det trengs en DPIA. Det kan ikke skyves over på læreren.' },
        { claim: 'Elever på 1.–7. trinn skal i all hovedsak ikke bruke KI selv.', isFact: true, why: 'Det er en nasjonal anbefaling fra 19. juni 2026. Den er veiledende, ikke en lov.' },
        { claim: 'EUs KI-forordning gjelder allerede som norsk lov.', isFact: false, why: 'Regjeringen arbeider med en norsk KI-lov. Fram til den trer i kraft, er det blant annet personopplysningsloven og opplæringslova som binder skolen.' },
        { claim: 'Det er greit å bruke en gratis tjeneste hvis eleven samtykker.', isFact: false, why: 'Elever står i et avhengighetsforhold til skolen, så samtykke er sjelden et gyldig grunnlag. Tjenesten må uansett være godkjent av skoleeier.' },
      ],
    },
    wash: {
      title: 'Datavask i grupper', min: 30, text: 'Fjern det som direkte eller indirekte peker ut noen. Diskuter tvilstilfellene før dere går videre.',
      cases: [
        {
          title: 'Referat fra elevsamtale',
          text: 'Oppsummer notatet: [[Jonas|Fornavn er nok til å kjenne igjen en elev på en liten skole.]] er bekymret for {{matematikkprøven|Faget alene peker ikke ut noen.}}. [[Foreldrene er nylig skilt|Familieforhold er private opplysninger og kan identifisere eleven.]], og han går til [[BUP|Kontakt med psykisk helsevern er en helseopplysning.]] på [[tirsdager klokken 10|Et fast tidspunkt gjør det lett å finne ut hvem det er.]]. Han ønsker {{flere oppgaver med eksempler|Et faglig ønske uten kobling til person er greit.}}.',
          washed: 'Foreslå tre måter å gjøre en elev tryggere før en matematikkprøve. Eleven ønsker flere oppgaver med eksempler.',
        },
        {
          title: 'Melding til foresatte',
          text: 'Skriv en vennlig melding til [[mor.hansen@example.com|En e-postadresse er en personopplysning.]] om at [[datteren i 3. klasse|Relasjon og trinn peker sammen mot en bestemt elev.]] har {{glemt gymtøy|Hendelsen i seg selv er triviell når den ikke er koblet til noen.}} tre ganger. Familien [[snakker somali hjemme|Språkbakgrunn kan røpe etnisk opprinnelse, som er en særlig kategori.]], så {{bruk enkelt språk|En instruks om form er helt i orden.}}.',
          washed: 'Skriv en kort og vennlig melding til foresatte om at eleven har glemt gymtøy flere ganger. Bruk enkelt språk som er lett å oversette.',
        },
      ],
    },
    levels: {
      title: 'Drøft rådene for ditt trinn', text: 'Rådene gjelder elevenes egen bruk. Udir arbeider fortsatt med utdyping og mulige unntak.',
      cols: ['Trinn', 'Anbefaling', 'Drøft på teamet'],
      rows: [
        { level: '1.–7. trinn', advice: 'Elevene skal i all hovedsak ikke gis tilgang til KI.', discuss: 'Hvordan kan vi snakke om KI uten at elevene bruker det selv?' },
        { level: '8.–10. trinn', advice: 'KI kan brukes gradvis og forsiktig, under veiledning, når lærerne først har fått nok kompetanse.', discuss: 'Hva må vi lærere kunne før vi slipper elevene til?' },
        { level: 'Videregående', advice: 'Elevene bør lære å bruke KI kritisk og hensiktsmessig, som forberedelse til videre utdanning og arbeid.', discuss: 'Når støtter KI målet i faget, og når tar den over arbeidet?' },
      ],
    },
    card: {
      title: 'Huskeregelkort', text: 'Skriv ut, laminer og heng opp på arbeidsrommet.', heading: 'Før du bruker KI på jobb', print: 'Skriv ut kortet',
      rules: [
        'Er verktøyet godkjent av skoleeier? Hvis du er usikker, spør før du bruker det.',
        'Logg inn med jobbkontoen, aldri en privat konto.',
        'Fjern navn, klasse, helse, familieforhold og andre detaljer som kan peke ut noen.',
        'Kontroller fakta og kilder. KI kan finne på begge deler.',
        'Du er ansvarlig for det du sender, publiserer eller vurderer.',
        'Sjekk rådene for trinnet før elever får bruke KI.',
      ],
    },
  },
  p2: {
    duel: {
      title: 'Prompt-duell', min: 10, text: 'Vis begge på storskjerm. Samme elev, samme spørsmål, to ulike instrukser. Hvem gjør tankearbeidet?',
      pupil: 'Elev', reply: 'KI', sample: 'Svarene er skrevet som eksempler.',
      sides: [
        { name: 'Svarmaskin', prompt: 'Du er en hjelpsom assistent. Svar på elevens spørsmål.', pupil: 'Hvorfor er blader grønne?', reply: 'Blader er grønne fordi de inneholder klorofyll. Klorofyll absorberer mest rødt og blått lys og reflekterer mer av det grønne.', effect: 'Eleven får et riktig svar og kan levere det uten å ha tenkt.' },
        { name: 'Læringsassistent', prompt: 'Du er en læringsassistent. Gi aldri hele svaret. Still ett spørsmål om gangen, bygg på det eleven sier, og be om en begrunnelse før du går videre.', pupil: 'Hvorfor er blader grønne?', reply: 'Godt spørsmål! Sollys er satt sammen av mange farger. Hva tror du skjer med de ulike fargene når lyset treffer et blad?', effect: 'Eleven må lage en hypotese, og læreren kan se hvordan den utvikler seg.' },
      ],
    },
    redesign: {
      title: 'Redesign en vurdering', min: 30, text: 'Ta fram en skriftlig hjemmeoppgave du allerede bruker. Velg grep som gjør prosessen synlig, og ta med deg planen.',
      taskLabel: 'Oppgaven din', taskPlaceholder: 'For eksempel: Skriv en artikkel om årsaker til første verdenskrig', pick: 'Velg to eller tre grep',
      planTitle: 'Ny plan', empty: 'Velg minst ett grep, så bygges planen her.', copy: 'Kopier planen',
      options: [
        { label: 'Start på skolen', step: 'Elevene lager problemstilling og disposisjon i timen, uten KI.' },
        { label: 'Læringslogg', step: 'Elevene noterer hva de har gjort, valgt bort og lært etter hver økt.' },
        { label: 'Utkast med respons', step: 'Elevene leverer et utkast, får respons og forklarer hva de endret.' },
        { label: 'Begrunnede kilder', step: 'Elevene forklarer hvordan de fant to av kildene og hvorfor de stoler på dem.' },
        { label: 'Åpenhet om KI', step: 'Elevene beskriver om og hvordan de brukte KI, og hva de selv bidro med.' },
        { label: 'Fagsamtale', step: 'Eleven forklarer sentrale valg muntlig i en kort samtale. Samtalen inngår i vurderingen.' },
      ],
    },
    sift: {
      title: 'Kildekritikk med SIFT', min: 20, text: 'Undersøk svaret i nye nettleserfaner. Gå ut av teksten og se hva andre sier, i stedet for å lese den nøyere.',
      sampleLabel: 'KI-svar laget for øvelsen. Kilden er oppdiktet.',
      sample: '«Forskning viser at elever lærer 43 prosent mer når de noterer for hånd (Nordic Journal of Classroom Cognition, 2021).»', revealLabel: 'Hva bør dere se etter?',
      steps: [
        { name: 'Stopp', todo: 'Hva får påstanden til å virke troverdig?', reveal: 'Et presist tall og en kilde i parentes ser faglig ut. Det sier ingenting om at de finnes.' },
        { name: 'Undersøk kilden', todo: 'Søk etter tidsskriftet i en ny fane.', reveal: 'Et ekte tidsskrift har nettside, redaksjon og arkiv. Her finner dere ingen av delene, for det er funnet på.' },
        { name: 'Finn annen dekning', todo: 'Søk etter selve påstanden, uten KI-ens ordlyd.', reveal: 'Det finnes ekte forskning på håndskrift og notater. Se om noen troverdige kilder støtter tallet, eller om funnene er mer sammensatte.' },
        { name: 'Spor tilbake', todo: 'Finn originalen bak tallet på 43 prosent.', reveal: 'Finner dere ingen original, kan påstanden ikke brukes. Skriv den om til noe dere kan dokumentere, eller stryk den.' },
      ],
    },
    recipes: {
      title: 'Prompt-oppskrifter', text: 'Kopier, bytt ut teksten i hakeparentes og lim inn i skolens godkjente verktøy.', copy: 'Kopier', copied: 'Kopiert',
      items: [
        { name: 'Sokratisk veileder', use: 'Når elever skal forstå et begrep.', prompt: 'Du er læringsassistent i [fag] for elever på [trinn]. Temaet er [tema]. Gi aldri hele svaret. Still ett kort spørsmål om gangen, og bygg på det eleven skriver. Hvis eleven står fast, gi et hint. Etter fem spørsmål ber du eleven oppsummere med egne ord.' },
        { name: 'Respons uten fasit', use: 'Når elever har et utkast.', prompt: 'Les utkastet nedenfor. Ikke skriv om teksten og ikke foreslå ferdige setninger. Pek på én ting som fungerer, og still to spørsmål som kan hjelpe eleven videre. Vurder bare disse kriteriene: [kriterier].' },
        { name: 'Faglig motstander', use: 'Når elever skal øve på å argumentere.', prompt: 'Ta motsatt standpunkt av eleven om [problemstilling]. Kom med ett argument om gangen, og be om belegg for påstander. Vær saklig. Avslutt etter fire runder og spør hvilket motargument som var vanskeligst å svare på.' },
        { name: 'Prosessvurdering', use: 'Når du planlegger en vurdering.', prompt: 'Jeg skal vurdere [kompetansemål] på [trinn]. Dagens oppgave er: [oppgave]. Foreslå tre måter å gjøre elevens prosess synlig på underveis. Ta med en kort fagsamtale, og forklar hva hvert grep viser om elevens kompetanse.' },
      ],
    },
  },
  p3: {
    sort: {
      title: 'Sorter i AILit-domener', min: 20, text: 'Plasser undervisningsaktivitetene i de fire domenene. Flere kan passe et stykke på vei, så begrunn valget før dere ser svaret.',
      choose: 'Velg domene', right: 'Passer best her.', wrong: 'Vi plasserte den et annet sted:',
      domains: [
        { id: 'engage', name: 'Samhandle med KI', text: 'Kjenne igjen KI i hverdagen og vurdere det den gir oss.' },
        { id: 'create', name: 'Skape med KI', text: 'Bruke KI som kreativ partner, med menneskelig styring.' },
        { id: 'manage', name: 'Styre KI', text: 'Vurdere når KI bør brukes, og når den bør la være.' },
        { id: 'shape', name: 'Forme KI', text: 'Forstå hvordan KI virker, hvor skjevheter oppstår og hvordan den påvirker samfunnet.' },
      ],
      items: [
        { text: 'Elevene finner fem steder de møtte KI i løpet av en dag.', answer: 'engage', why: 'Det handler om å kjenne igjen KI.' },
        { text: 'Elevene lager en podkastidé med KI og dokumenterer hva de selv bestemte.', answer: 'create', why: 'KI er partner, og eleven beholder styringen.' },
        { text: 'Klassen lager regler for hvilke deler av et prosjekt KI kan hjelpe med.', answer: 'manage', why: 'Elevene avgjør hva som kan delegeres.' },
        { text: 'Elevene trener en enkel bildeklassifiserer og ser hva som skjer når eksemplene er skjeve.', answer: 'shape', why: 'De undersøker hvordan data former systemet.' },
        { text: 'Elevene kontrollerer et KI-svar mot tre uavhengige kilder.', answer: 'engage', why: 'De vurderer kvaliteten på det KI leverer.' },
        { text: 'Elevene diskuterer hvem som påvirkes når en algoritme sorterer jobbsøknader.', answer: 'shape', why: 'De ser på virkningen for samfunnet.' },
      ],
    },
    act: {
      title: 'Hva sier KI-forordningen?', min: 20, text: 'Plasser hvert tilfelle. Kategoriene følger EU-reglene, som ennå ikke er norsk lov. GDPR gjelder i alle tilfellene der det behandles personopplysninger.',
      right: 'Enig.', wrong: 'Vi lander på noe annet:',
      answers: [
        { id: 'forbidden', name: 'Forbudt' }, { id: 'highrisk', name: 'Høyrisiko' }, { id: 'transparency', name: 'Informasjonsplikt' }, { id: 'none', name: 'Ingen særkrav' },
      ],
      items: [
        { text: 'Et kamera tolker ansiktsuttrykk for å måle om elevene er engasjerte.', answer: 'forbidden', why: 'Artikkel 5(1)(f) forbyr å utlede følelser fra biometriske data i utdanning. Unntaket gjelder medisinske formål og sikkerhet.' },
        { text: 'Et system vurderer elevsvar og styrer hva eleven skal lære videre.', answer: 'highrisk', why: 'Vedlegg III omfatter systemer som evaluerer læringsutbytte. Kravene gjelder i EU fra 2. desember 2027.' },
        { text: 'En samtalerobot svarer på spørsmål om skoleruta på skolens nettside.', answer: 'transparency', why: 'Artikkel 50 krever at folk får vite at de snakker med et KI-system.' },
        { text: 'Et program overvåker elever på prøve for å oppdage juks.', answer: 'highrisk', why: 'Overvåking av forbudt atferd under prøver står i vedlegg III. Tolker systemet også følelser, kan det være forbudt.' },
        { text: 'En lærer bruker stavekontroll med KI på et ukebrev uten personopplysninger.', answer: 'none', why: 'Dette er lav risiko. Skolens egne regler for verktøy gjelder fortsatt.' },
      ],
    },
    poster: {
      title: 'Klasseromsplakat', text: 'De fire domenene og fem etiske huskeregler for elever.', heading: 'Du styrer, KI hjelper', print: 'Skriv ut plakaten',
      rules: ['Tenk selv først.', 'Sjekk om det stemmer.', 'Fortell når du har brukt KI.', 'Hold andres og egne private opplysninger utenfor.', 'Spør hvem som kan bli urettferdig behandlet.'],
    },
  },
  models: {
    heading: 'Velg gjennomføring',
    list: [
      { title: 'Halvdags workshop', text: '20 minutter felles innledning, så tre stasjoner som gruppene roterer mellom.' },
      { title: 'Forløp over et semester', text: 'Tre samlinger på 90 minutter, for eksempel én pakke per samling. Mellom samlingene prøver lærerne ut noe lite i klasserommet, innenfor rådene for trinnet.' },
      { title: 'Ressursportal', text: 'Denne siden. Øvelser, sjekklister, maler og kilder ligger åpent, så skolen kan bruke dem etter kurset.' },
    ],
    planner: {
      title: 'Lag tidsplan for workshopen', text: 'Tidsplanen regner med 5 minutter til hvert stasjonsbytte.', start: 'Starter klokken', length: 'Minutter per stasjon',
      intro: 'Felles innledning', round: 'Runde', time: 'Tid', group: 'Gruppe', end: 'Ferdig',
      stations: ['Case og datavask', 'KI-lab og prompting', 'SIFT-kildekritikk'],
    },
  },
  rules: {
    heading: 'Lov, anbefaling eller mening?',
    lead: 'De tre har ulik tyngde. Si alltid hvilken av dem du viser til.',
    cols: [
      { name: 'Lovkrav', status: 'Bindende', items: [
        'GDPR og personopplysningsloven: behandlingsgrunnlag, databehandleravtale (art. 28) og DPIA ved høy risiko (art. 35).',
        'Skoleeier er behandlingsansvarlig. Leverandøren kan ikke bruke elevdata til modelltrening uten instruks.',
        'Opplæringslova og læreplanverket setter rammen for opplæring og vurdering.',
        'EUs KI-forordning er bindende i EU, men ennå ikke gjennomført i norsk rett.',
      ] },
      { name: 'Nasjonale anbefalinger', status: 'Veiledende', items: [
        '1.–7. trinn: Elevene skal i all hovedsak ikke bruke KI selv (regjeringen, 19. juni 2026).',
        '8.–10. trinn: gradvis og forsiktig bruk under veiledning.',
        'Videregående: lære å bruke KI kritisk og hensiktsmessig.',
        'Udir om vurdering: varier vurderingsformene og følg læringsprosessen underveis.',
      ] },
      { name: 'Fagdebatt', status: 'Faglige meninger', items: [
        'OECD (2026) advarer mot «metakognitiv latskap»: Eleven løser oppgaven bedre, men lærer ikke nødvendigvis mer.',
        'OECD peker også på at KI kan støtte læring når den styres av tydelige pedagogiske prinsipper.',
        'M. L. Alveberg (Utdanningsnytt, 2026) argumenterer mot å sette ut tenking og læring til KI.',
      ] },
    ],
    timeline: { title: 'Frister i EU og Norge', text: '' },
    dates: [
      { date: '2024', place: 'EU', text: 'KI-forordningen trer i kraft.' },
      { date: '2. februar 2025', place: 'EU', text: 'Forbudene begynner å gjelde, også forbudet mot emosjonsgjenkjenning i skolen.' },
      { date: '27. juli 2026', place: 'EU', text: 'Endringsforordningen Digital Omnibus om KI (2026/1744) trer i kraft og utsetter høyrisikokravene.' },
      { date: '2. august 2026', place: 'EU', text: 'Informasjonsplikten i artikkel 50 begynner å gjelde.' },
      { date: '11. desember 2026', place: 'Norge', text: 'Høringsfristen for hvordan omnibus-endringene skal tas inn i den norske KI-loven.' },
      { date: '2. desember 2027', place: 'EU', text: 'Kravene til høyrisikosystemer i utdanning (vedlegg III) begynner å gjelde.' },
    ],
    norway: 'Det finnes ingen norsk ikrafttredelsesdato ennå. Fram til KI-loven gjelder, er det personopplysningsloven, opplæringslova og læreplanverket som binder norske skoler.',
  },
  sources: {
    heading: 'Kilder', checked: 'Regelverk og anbefalinger er kontrollert 28. desember 2026.',
    disclaimer: 'Siden er opplæringsmateriell, ikke juridisk rådgivning. Spør personvernombudet når du er i tvil.',
    list: [
      { title: 'Regjeringen: Kunstig intelligens skal i all hovedsak ikke brukes i barneskolen', note: '19. juni 2026', url: url.gov },
      { title: 'Udir: Anbefalinger om bruk av KI på ulike trinn', note: 'Under arbeid, sist endret 12. oktober 2026', url: url.udirLevels },
      { title: 'Udir: Hva skal elevene lære om og med KI?', note: '2026', url: url.udirLearn },
      { title: 'Udir: Hvordan kan skolen bruke KI på en trygg måte?', note: '2026', url: url.udirSafe },
      { title: 'Udir: KI i opplæring og vurdering', note: '2026', url: url.udirAssess },
      { title: 'KS: Nasjonal DPIA for kunstig intelligens', note: 'SkoleSec', url: url.ks },
      { title: 'Forordning (EU) 2026/1744, Digital Omnibus om KI', note: 'EUR-Lex', url: url.omnibus },
      { title: 'Høring om EUs KI-omnibus', note: 'Digitaliserings- og forvaltningsdepartementet, 30. oktober 2026', url: url.hearing },
      { title: 'AILit Framework', note: 'EU-kommisjonen og OECD, endelig versjon juni 2026', url: url.ailit },
      { title: 'OECD Digital Education Outlook 2026', note: 'OECD', url: url.oecd },
      { title: 'M. L. Alveberg: KI i skolen: Vi kan ikke outsource tenking og læring til kunstig intelligens', note: 'Utdanningsnytt, 2026' },
      { title: 'M. Caulfield: SIFT-metoden. S. Wineburg m.fl.: lateral lesing', note: 'Metoden bak kildekritikkøvelsen' },
    ],
  },
};

const en: Course = {
  meta: {
    title: 'AI training for teachers',
    description: 'Three course packages on AI in Norwegian schools, with exercises, templates, checklists and a guide to what is law, advice and opinion.',
  },
  nav: {
    home: 'Portfolio', label: 'On this page', langLabel: 'Language', skip: 'Skip to content',
    items: [
      { href: '#pakker', label: 'Packages' },
      { href: '#gjennomforing', label: 'Delivery' },
      { href: '#regelverk', label: 'Rules' },
      { href: '#kilder', label: 'Sources' },
    ],
  },
  hero: {
    title: 'AI training for teachers',
    lead: 'Three course packages for whole staff, subject teachers and lead teachers in Norwegian schools. Do the exercises right here, alone or on the big screen.',
    washIntro: 'Try it now: a teacher is about to paste this into an AI service. Select everything that has to go.',
  },
  wash: {
    found: 'Removed', of: 'of',
    done: 'Everything is removed. Remember that washing the text does not make a tool approved: only use services your school owner has assessed.',
    showWashed: 'Show a safe version',
    hint: 'Some of the underlined phrases are harmless.',
  },
  heroCase: {
    title: 'Help with feedback',
    text: 'Write feedback to [[Emma Lund|A name identifies the pupil directly.]] in [[class 9B|Class and year narrow down who this is.]] on {{an essay about cells|The type of task says nothing about who the pupil is.}}. She has [[dyslexia|Health information. This is a special category of personal data.]] and has been [[absent a lot this autumn|Absence combined with other details can single out the pupil.]]. The text has {{a good structure|An academic judgement with no link to a person is fine.}}, but {{few subject terms|An academic judgement with no link to a person is fine.}}.',
    washed: 'Draft feedback on a lower secondary essay about cells. The text has a good structure but few subject terms. Use short sentences and plain language.',
  },
  packages: {
    heading: 'Choose a package', goalLabel: 'Goal', whoLabel: 'Suits',
    list: [
      { name: 'Safe start and rules', who: 'All teachers, school leaders and beginners who want clear boundaries.', goal: 'Understand what generative AI is, know the national guidance for your year group and protect privacy in everyday work.' },
      { name: 'AI as a learning assistant, and assessment', who: 'Subject teachers in lower and upper secondary.', goal: 'Use AI as a learning assistant rather than an answer machine, and design assessment that shows the pupil’s own thinking.' },
      { name: 'AI literacy and understanding technology', who: 'Lead teachers, ICT coordinators, and Norwegian and social studies teachers in lower and upper secondary.', goal: 'Understand and teach AI as a technology and a force in society, based on the AILit Framework.' },
    ],
  },
  minutes: 'min',
  p1: {
    myth: {
      title: 'Myth or fact?', min: 10, text: 'Decide on each claim. In a group, vote anonymously in Mentimeter or Kahoot first, then open the answer here.',
      myth: 'Myth', fact: 'Fact', right: 'Correct.', wrong: 'Not quite.', score: 'correct',
      items: [
        { claim: 'Once I have removed the pupil’s name, the text is anonymous.', isFact: false, why: 'Class, diagnosis, absence and events can together single out the pupil. It is then still personal data.' },
        { claim: 'A language model looks up the answer in a database.', isFact: false, why: 'It calculates likely text. That is why it can produce convincing errors and sources that do not exist, often called hallucinations.' },
        { claim: 'The school owner is the data controller when a school uses an AI tool with pupil data.', isFact: true, why: 'The school owner needs a legal basis and a data processing agreement, and must assess whether a DPIA is needed. This cannot be passed on to the teacher.' },
        { claim: 'Pupils in years 1–7 should, as a main rule, not use AI themselves.', isFact: true, why: 'This is national advice from 19 June 2026. It is guidance, not law.' },
        { claim: 'The EU AI Act already applies as Norwegian law.', isFact: false, why: 'The government is working on a Norwegian AI act. Until it enters into force, schools are bound by the Personal Data Act and the Education Act, among others.' },
        { claim: 'A free service is fine as long as the pupil consents.', isFact: false, why: 'Pupils depend on their school, so consent is rarely a valid basis. The service must be approved by the school owner in any case.' },
      ],
    },
    wash: {
      title: 'Data washing in groups', min: 30, text: 'Remove everything that directly or indirectly identifies someone. Discuss the borderline cases before moving on.',
      cases: [
        {
          title: 'Notes from a pupil meeting',
          text: 'Summarise this note: [[Jonas|A first name is enough to recognise a pupil at a small school.]] is worried about {{the maths test|The subject alone does not identify anyone.}}. [[His parents recently divorced|Family circumstances are private and can identify the pupil.]], and he sees [[the child mental health service|Contact with mental health care is health information.]] on [[Tuesdays at 10|A fixed time makes it easy to work out who this is.]]. He wants {{more tasks with worked examples|An academic wish with no link to a person is fine.}}.',
          washed: 'Suggest three ways to help a pupil feel more confident before a maths test. The pupil would like more tasks with worked examples.',
        },
        {
          title: 'Message to parents',
          text: 'Write a friendly message to [[mor.hansen@example.com|An email address is personal data.]] saying that [[her daughter in year 3|Relationship and year together point to one pupil.]] has {{forgotten her PE kit|The event is trivial when it is not linked to anyone.}} three times. The family [[speaks Somali at home|Language background can reveal ethnic origin, a special category.]], so {{use plain language|An instruction about style is fine.}}.',
          washed: 'Write a short, friendly message to parents saying the pupil has forgotten their PE kit several times. Use plain language that is easy to translate.',
        },
      ],
    },
    levels: {
      title: 'Discuss the advice for your year group', text: 'The advice covers pupils’ own use. The Directorate for Education (Udir) is still working on details and possible exceptions.',
      cols: ['Level', 'Advice', 'Discuss in your team'],
      rows: [
        { level: 'Years 1–7', advice: 'Pupils should, as a main rule, not be given access to AI.', discuss: 'How can we talk about AI without pupils using it themselves?' },
        { level: 'Years 8–10', advice: 'AI can be used gradually and carefully, under guidance, once teachers have enough competence.', discuss: 'What do we as teachers need to know before pupils get access?' },
        { level: 'Upper secondary', advice: 'Pupils should learn to use AI critically and appropriately, to prepare for further education and work.', discuss: 'When does AI support the learning goal, and when does it take over the work?' },
      ],
    },
    card: {
      title: 'Reminder card', text: 'Print it, laminate it and put it up in the staff room.', heading: 'Before you use AI at work', print: 'Print the card',
      rules: [
        'Has the school owner approved the tool? If you are unsure, ask before using it.',
        'Sign in with your work account, never a private one.',
        'Remove names, class, health, family circumstances and other details that can identify someone.',
        'Check facts and sources. AI can make up both.',
        'You are responsible for what you send, publish or assess.',
        'Check the advice for the year group before pupils use AI.',
      ],
    },
  },
  p2: {
    duel: {
      title: 'Prompt duel', min: 10, text: 'Show both on the big screen. Same pupil, same question, two different instructions. Who does the thinking?',
      pupil: 'Pupil', reply: 'AI', sample: 'The replies are written as examples.',
      sides: [
        { name: 'Answer machine', prompt: 'You are a helpful assistant. Answer the pupil’s question.', pupil: 'Why are leaves green?', reply: 'Leaves are green because they contain chlorophyll. Chlorophyll absorbs mostly red and blue light and reflects more of the green.', effect: 'The pupil gets a correct answer and can hand it in without thinking.' },
        { name: 'Learning assistant', prompt: 'You are a learning assistant. Never give the full answer. Ask one question at a time, build on what the pupil says, and ask for a reason before moving on.', pupil: 'Why are leaves green?', reply: 'Good question! Sunlight is made up of many colours. What do you think happens to the different colours when the light hits a leaf?', effect: 'The pupil has to form a hypothesis, and the teacher can see how it develops.' },
      ],
    },
    redesign: {
      title: 'Redesign an assessment', min: 30, text: 'Take a written homework task you already use. Choose steps that make the process visible, and take the plan with you.',
      taskLabel: 'Your task', taskPlaceholder: 'For example: Write an article about the causes of the First World War', pick: 'Choose two or three steps',
      planTitle: 'New plan', empty: 'Choose at least one step and the plan appears here.', copy: 'Copy the plan',
      options: [
        { label: 'Start at school', step: 'Pupils write a research question and an outline in class, without AI.' },
        { label: 'Learning log', step: 'After each session, pupils note what they did, rejected and learned.' },
        { label: 'Draft with feedback', step: 'Pupils hand in a draft, get feedback and explain what they changed.' },
        { label: 'Justified sources', step: 'Pupils explain how they found two of their sources and why they trust them.' },
        { label: 'Openness about AI', step: 'Pupils describe whether and how they used AI, and what they contributed themselves.' },
        { label: 'Subject conversation', step: 'The pupil explains key choices in a short conversation, which is part of the assessment.' },
      ],
    },
    sift: {
      title: 'Source checking with SIFT', min: 20, text: 'Investigate the answer in new browser tabs. Leave the text and see what others say, instead of reading it more closely.',
      sampleLabel: 'AI answer made for this exercise. The source is invented.',
      sample: '“Research shows that pupils learn 43 per cent more when they take notes by hand (Nordic Journal of Classroom Cognition, 2021).”', revealLabel: 'What should you look for?',
      steps: [
        { name: 'Stop', todo: 'What makes the claim seem credible?', reveal: 'A precise number and a source in brackets look scholarly. They do not prove that either exists.' },
        { name: 'Investigate the source', todo: 'Search for the journal in a new tab.', reveal: 'A real journal has a website, editors and an archive. You will find none of these, because it is invented.' },
        { name: 'Find other coverage', todo: 'Search for the claim itself, without the AI’s wording.', reveal: 'There is real research on handwriting and note-taking. See whether credible sources support the number, or whether the findings are more mixed.' },
        { name: 'Trace it back', todo: 'Find the original behind the 43 per cent.', reveal: 'If there is no original, the claim cannot be used. Rewrite it as something you can document, or delete it.' },
      ],
    },
    recipes: {
      title: 'Prompt recipes', text: 'Copy, replace the text in square brackets and paste into your school’s approved tool.', copy: 'Copy', copied: 'Copied',
      items: [
        { name: 'Socratic tutor', use: 'When pupils need to understand a concept.', prompt: 'You are a learning assistant in [subject] for pupils in [year]. The topic is [topic]. Never give the full answer. Ask one short question at a time and build on what the pupil writes. If the pupil is stuck, give a hint. After five questions, ask the pupil to summarise in their own words.' },
        { name: 'Feedback without answers', use: 'When pupils have a draft.', prompt: 'Read the draft below. Do not rewrite the text or suggest finished sentences. Point out one thing that works, and ask two questions that can help the pupil move on. Only consider these criteria: [criteria].' },
        { name: 'Debate opponent', use: 'When pupils practise arguing a case.', prompt: 'Take the opposite position to the pupil on [question]. Give one argument at a time and ask for evidence for claims. Stay factual. Stop after four rounds and ask which counter-argument was hardest to answer.' },
        { name: 'Process assessment', use: 'When you plan an assessment.', prompt: 'I am assessing [competence aim] in [year]. The current task is: [task]. Suggest three ways to make the pupil’s process visible along the way. Include a short subject conversation, and explain what each step shows about the pupil’s competence.' },
      ],
    },
  },
  p3: {
    sort: {
      title: 'Sort by AILit domain', min: 20, text: 'Place the classroom activities in the four domains. Several may partly fit, so give your reasons before you see the answer.',
      choose: 'Choose a domain', right: 'Fits best here.', wrong: 'We placed it elsewhere:',
      domains: [
        { id: 'engage', name: 'Engage with AI', text: 'Recognise AI in everyday life and evaluate what it gives us.' },
        { id: 'create', name: 'Create with AI', text: 'Use AI as a creative partner, with people in control.' },
        { id: 'manage', name: 'Manage AI', text: 'Decide when AI should be used, and when it should not.' },
        { id: 'shape', name: 'Shape AI', text: 'Understand how AI works, where bias arises and how it affects society.' },
      ],
      items: [
        { text: 'Pupils find five places where they met AI during one day.', answer: 'engage', why: 'This is about recognising AI.' },
        { text: 'Pupils develop a podcast idea with AI and document what they decided themselves.', answer: 'create', why: 'AI is a partner, and the pupil stays in control.' },
        { text: 'The class sets rules for which parts of a project AI may help with.', answer: 'manage', why: 'Pupils decide what can be delegated.' },
        { text: 'Pupils train a simple image classifier and see what happens when the examples are skewed.', answer: 'shape', why: 'They explore how data shapes the system.' },
        { text: 'Pupils check an AI answer against three independent sources.', answer: 'engage', why: 'They evaluate the quality of what AI delivers.' },
        { text: 'Pupils discuss who is affected when an algorithm sorts job applications.', answer: 'shape', why: 'They look at the effect on society.' },
      ],
    },
    act: {
      title: 'What does the EU AI Act say?', min: 20, text: 'Place each case. The categories follow the EU rules, which are not yet Norwegian law. GDPR applies in every case where personal data is processed.',
      right: 'Agreed.', wrong: 'We reach a different answer:',
      answers: [
        { id: 'forbidden', name: 'Prohibited' }, { id: 'highrisk', name: 'High risk' }, { id: 'transparency', name: 'Duty to inform' }, { id: 'none', name: 'No special rules' },
      ],
      items: [
        { text: 'A camera reads facial expressions to measure whether pupils are engaged.', answer: 'forbidden', why: 'Article 5(1)(f) prohibits inferring emotions from biometric data in education. The exception covers medical and safety purposes.' },
        { text: 'A system marks pupils’ answers and steers what they learn next.', answer: 'highrisk', why: 'Annex III covers systems that evaluate learning outcomes. The requirements apply in the EU from 2 December 2027.' },
        { text: 'A chatbot answers questions about term dates on the school website.', answer: 'transparency', why: 'Article 50 requires that people are told they are talking to an AI system.' },
        { text: 'Software monitors pupils during a test to detect cheating.', answer: 'highrisk', why: 'Monitoring prohibited behaviour during tests is listed in Annex III. If the system also infers emotions, it may be prohibited.' },
        { text: 'A teacher uses an AI spell checker on a newsletter with no personal data.', answer: 'none', why: 'This is low risk. The school’s own rules for tools still apply.' },
      ],
    },
    poster: {
      title: 'Classroom poster', text: 'The four domains and five ethical reminders for pupils.', heading: 'You steer, AI helps', print: 'Print the poster',
      rules: ['Think for yourself first.', 'Check whether it is true.', 'Say when you have used AI.', 'Keep private information out, yours and others’.', 'Ask who might be treated unfairly.'],
    },
  },
  models: {
    heading: 'Choose how to run it',
    list: [
      { title: 'Half-day workshop', text: 'A 20-minute shared introduction, then three stations that groups rotate between.' },
      { title: 'Course over a term', text: 'Three 90-minute sessions, for example one package each. Between sessions, teachers try something small in class, within the advice for their year group.' },
      { title: 'Resource portal', text: 'This page. Exercises, checklists, templates and sources stay open, so the school can use them after the course.' },
    ],
    planner: {
      title: 'Plan the workshop', text: 'The schedule allows 5 minutes for each change of station.', start: 'Starts at', length: 'Minutes per station',
      intro: 'Shared introduction', round: 'Round', time: 'Time', group: 'Group', end: 'Finish',
      stations: ['Cases and data washing', 'AI lab and prompting', 'SIFT source checking'],
    },
  },
  rules: {
    heading: 'Law, advice or opinion?',
    lead: 'The three carry different weight. Always say which one you are referring to.',
    cols: [
      { name: 'Legal requirements', status: 'Binding', items: [
        'GDPR and the Personal Data Act: legal basis, data processing agreement (Art. 28) and DPIA when the risk is high (Art. 35).',
        'The school owner is the data controller. The supplier may not use pupil data to train models without instructions.',
        'The Education Act and the national curriculum set the framework for teaching and assessment.',
        'The EU AI Act is binding in the EU, but not yet implemented in Norwegian law.',
      ] },
      { name: 'National advice', status: 'Guidance', items: [
        'Years 1–7: pupils should, as a main rule, not use AI themselves (the government, 19 June 2026).',
        'Years 8–10: gradual and careful use under guidance.',
        'Upper secondary: learn to use AI critically and appropriately.',
        'Udir on assessment: vary the forms of assessment and follow the learning process along the way.',
      ] },
      { name: 'Professional debate', status: 'Opinions', items: [
        'The OECD (2026) warns of “metacognitive laziness”: pupils do the task better, but do not necessarily learn more.',
        'The OECD also notes that AI can support learning when guided by clear teaching principles.',
        'M. L. Alveberg (Utdanningsnytt, 2026) argues against handing thinking and learning over to AI.',
      ] },
    ],
    timeline: { title: 'Dates in the EU and Norway', text: '' },
    dates: [
      { date: '2024', place: 'EU', text: 'The AI Act enters into force.' },
      { date: '2 February 2025', place: 'EU', text: 'The prohibitions start to apply, including the ban on emotion recognition in schools.' },
      { date: '27 July 2026', place: 'EU', text: 'The Digital Omnibus on AI (2026/1744) enters into force and postpones the high-risk requirements.' },
      { date: '2 August 2026', place: 'EU', text: 'The duty to inform in Article 50 starts to apply.' },
      { date: '11 December 2026', place: 'Norway', text: 'Consultation deadline on how the omnibus changes should be included in the Norwegian AI act.' },
      { date: '2 December 2027', place: 'EU', text: 'The requirements for high-risk systems in education (Annex III) start to apply.' },
    ],
    norway: 'There is no Norwegian start date yet. Until the AI act applies, Norwegian schools are bound by the Personal Data Act, the Education Act and the national curriculum.',
  },
  sources: {
    heading: 'Sources', checked: 'Rules and advice were checked on 28 December 2026.',
    disclaimer: 'This page is training material, not legal advice. Ask your data protection officer when in doubt.',
    list: [
      { title: 'Norwegian government: AI should mainly not be used in primary school', note: '19 June 2026, in Norwegian', url: url.gov },
      { title: 'Udir: Advice on using AI at different levels', note: 'In progress, last changed 12 October 2026, in Norwegian', url: url.udirLevels },
      { title: 'Udir: What should pupils learn about and with AI?', note: '2026, in Norwegian', url: url.udirLearn },
      { title: 'Udir: How can schools use AI safely?', note: '2026, in Norwegian', url: url.udirSafe },
      { title: 'Udir: AI in teaching and assessment', note: '2026, in Norwegian', url: url.udirAssess },
      { title: 'KS: National DPIA for artificial intelligence', note: 'SkoleSec, in Norwegian', url: url.ks },
      { title: 'Regulation (EU) 2026/1744, Digital Omnibus on AI', note: 'EUR-Lex', url: url.omnibus },
      { title: 'Consultation on the EU AI omnibus', note: 'Ministry of Digitalisation and Public Governance, 30 October 2026, in Norwegian', url: url.hearing },
      { title: 'AILit Framework', note: 'European Commission and OECD, final version June 2026', url: url.ailit },
      { title: 'OECD Digital Education Outlook 2026', note: 'OECD', url: url.oecd },
      { title: 'M. L. Alveberg: KI i skolen: Vi kan ikke outsource tenking og læring til kunstig intelligens', note: 'Utdanningsnytt, 2026, in Norwegian' },
      { title: 'M. Caulfield: the SIFT method. S. Wineburg et al.: lateral reading', note: 'The method behind the source-checking exercise' },
    ],
  },
};

export const course: Record<Locale, Course> = { nb, en };

export interface WashPart { text: string; kind: 'plain' | 'personal' | 'harmless'; why: string }

/** Split wash markup into plain and clickable parts. */
export function parseWash(source: string): WashPart[] {
  const parts: WashPart[] = [];
  const re = /\[\[(.+?)\|(.+?)\]\]|\{\{(.+?)\|(.+?)\}\}/g;
  let last = 0;
  for (const m of source.matchAll(re)) {
    const at = m.index ?? 0;
    if (at > last) parts.push({ text: source.slice(last, at), kind: 'plain', why: '' });
    parts.push(m[1]
      ? { text: m[1], kind: 'personal', why: m[2] ?? '' }
      : { text: m[3] ?? '', kind: 'harmless', why: m[4] ?? '' });
    last = at + m[0].length;
  }
  if (last < source.length) parts.push({ text: source.slice(last), kind: 'plain', why: '' });
  return parts;
}
