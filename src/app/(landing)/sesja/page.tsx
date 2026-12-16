import type { Metadata } from 'next'
import TestimonialsCarousel, { type Slide } from '@/components/TestimonialsCarousel'
import ZencalCalendar from '@/components/ZencalCalendar'
import FaqAccordion, { type FaqItem } from '@/components/FaqAccordion'
import FbViewContent from '@/components/FbViewContent'
import LpVideo from '@/components/LpVideo'
import LpStickyCta from '@/components/LpStickyCta'
import { client } from '@/sanity/client'

export const metadata: Metadata = {
  title: 'Bezpłatna sesja diagnozująca 1 na 1 (30 min)',
  description: 'Dowozisz kolejny cel, a napięcie zostaje? Bezpłatna, 30-minutowa sesja 1 na 1 z Krzysztofem Wnękiem. Bez ogólników i bez sprzedażowej presji.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title: 'Bezpłatna sesja diagnozująca 1 na 1 | Krzysztof Wnęk',
    description: 'Dowozisz kolejny cel, a napięcie zostaje? 30 minut 1 na 1, bez sprzedażowej presji.',
    url: '/sesja',
    images: [{ url: '/krzysztof-wnek.jpg', width: 800, height: 1000, alt: 'Krzysztof Wnęk' }],
  },
}

// Glues one-letter Polish words to the next word so they never end a line.
function nb(s: string) {
  let out = s
  for (let i = 0; i < 2; i++) out = out.replace(/(^|[\s(„])([aiouwzAIOUWZ])\s/g, '$1$2 ')
  return out
}

const CAL = 'kalendarz'
const CTA = 'Wybierz termin rozmowy'

const SITUATIONS = [
  '„Jeszcze tylko ten projekt. Ten kwartał. I w końcu odetchnę.”',
  'Cel dowieziony. Ulga trwa chwilę, a na horyzoncie już kolejny szczyt.',
  'Wieczorem nie potrafisz wyłączyć głowy.',
  'Jesteś z bliskimi, ale myślami wciąż siedzisz w pracy.',
  'Napięcie w ciele stało się Twoim stanem normalnym.',
  'Na zewnątrz wszystko się zgadza. W środku jedziesz na oparach.',
]

const SABOTEURS = [
  { label: 'Sabotażysta 01', name: 'Ciągła presja osiągania' },
  { label: 'Sabotażysta 02', name: 'Perfekcjonizm' },
  { label: 'Sabotażysta 03', name: 'Nadmierna kontrola' },
]

const STATS = [
  { num: '20+ lat', label: 'W biznesie, IT i własnej firmie' },
  { num: '500 tys', label: 'Absolwentów Positive Intelligence®' },
  { num: '52', label: 'Odcinki na YouTube' },
  { num: 'WSB-NLU', label: 'Wykładowca' },
]

const STEPS = [
  { num: 'I', title: 'Twoja sytuacja', desc: 'Spojrzymy na to, gdzie dziś jesteś, i na główne źródła napięcia.' },
  { num: 'II', title: 'Twoi sabotażyści', desc: 'Nazwiemy mechanizmy, które po cichu przesuwają Twój horyzont.' },
  { num: 'III', title: 'Narzędzie i decyzja', desc: 'Wyjdziesz z jednym konkretnym narzędziem do wdrożenia od razu i jasnym planem dla siebie.' },
]

const FAQ: FaqItem[] = [
  { q: 'Czy to rozmowa sprzedażowa?', a: 'Nie. To robocza rozmowa o Twojej sytuacji, bez ogólników i bez presji. Jeśli po niej zechcesz pójść dalej, krótko opowiem Ci o moim systemie pracy. Jeśli nie, wyjdziesz z diagnozą i planem działania dla siebie.' },
  { q: 'Ile to kosztuje?', a: 'Nic. Sesja jest bezpłatna i do niczego Cię nie zobowiązuje.' },
  { q: 'Jak wygląda spotkanie?', a: 'To 30 minut online, 1 na 1. Po wyborze terminu dostaniesz na e-mail potwierdzenie i szczegóły spotkania.' },
  { q: 'Czy muszę się jakoś przygotować?', a: 'Nie. Przy rezerwacji odpowiesz na dwa krótkie pytania, żebym mógł dobrze przygotować się do rozmowy. Resztą zajmiemy się razem.' },
  { q: 'Mam teraz dużo na głowie. Może później?', a: 'Rozumiem. Tylko że spokojniejszy tydzień w biznesie rzadko przychodzi sam. To 30 minut, po których będziesz wiedział, co konkretnie zabiera Ci spokój i od czego zacząć.' },
  { q: 'Czy to coaching albo terapia?', a: 'Pracuję metodą Fitnessu Mentalnego (Positive Intelligence®), która łączy neuronaukę, psychologię behawioralno-poznawczą i psychologię pozytywną. To trening, który buduje nowe nawyki reagowania na presję. Efekty są mierzalne i trwałe.' },
].map((i) => ({ q: nb(i.q), a: nb(i.a) }))

export default async function SesjaPage() {
  const testimonials = await client.fetch<Slide[]>(
    `*[_type == "testimonial"] | order(order asc) { name, role, quote, vimeoId, "thumbnailUrl": thumbnail.asset->url }`,
    {},
    { next: { revalidate: 60 } }
  ).catch(() => [])

  return (
    <div className="lp">
      <FbViewContent />

      {/* HERO */}
      <section className="lp-hero" id="lp-hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="lp-hero-inner">
          <div className="lp-hero-text">
            <div className="eyebrow on-dark">Bezpłatna sesja diagnozująca · 1 na 1</div>
            <h1 className="display">
              Dowozisz kolejny cel.<br /><span className="it">Napięcie</span> zostaje.
            </h1>
            <p className="lp-hero-sub">
              {nb('Pomagam liderom, przedsiębiorcom i menedżerom przestać płacić za sukces zdrowiem i relacjami. Bez obniżania standardów i bez zwalniania tempa.')}
            </p>
            <a href={`#${CAL}`} className="btn btn-teal">{CTA} <span className="arrow">→</span></a>
            <p className="lp-hero-tag">30 min · online · bezpłatnie · bez presji sprzedażowej</p>
          </div>
        </div>
      </section>

      {/* CZY TO O TOBIE */}
      <section className="sec light lp-sec">
        <div className="wrap">
          <div className="reveal">
            <div className="eyebrow">01 Czy to o Tobie?</div>
            <h2 className="lp-h2">Zapewne znasz <span className="it">ten</span> moment.</h2>
          </div>
          <div className="problem-rule reveal" />
          <div className="lp-situations">
            {SITUATIONS.map((text, i) => (
              <div key={i} className="problem-card reveal" data-delay={String(i % 3)}>
                <div className="num">0{i + 1}</div>
                <p>{nb(text)}</p>
              </div>
            ))}
          </div>
          <p className="lp-lead reveal">
            {nb('Jeśli kiwasz głową, to nie dlatego, że brakuje Ci ambicji albo dyscypliny. Wręcz przeciwnie. W tę pułapkę wpadają ludzie, którzy potrafią dowozić wyniki: liderzy, przedsiębiorcy, menedżerowie.')}
          </p>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="sec dark lp-sec">
        <div className="wrap-narrow">
          <div className="reveal">
            <div className="eyebrow on-dark">02 Gdzie leży problem</div>
            <h2 className="lp-h2">To nie jest problem z <span className="it">organizacją czasu</span>.</h2>
          </div>
          <div className="lp-cols reveal" data-delay="1">
            <p>{nb('Kolejna książka o produktywności ani lepszy kalendarz tu nie pomogą. Za ciągłym napięciem stoi Twój nawykowy program w głowie.')}</p>
            <p>{nb('W metodologii Fitnessu Mentalnego, która ma korzenie na Uniwersytecie Stanforda, nazywamy te programy Sabotażystami. To automatyczne mechanizmy, które wmawiają Ci, że spokój leży dopiero za następnym wynikiem.')}</p>
          </div>
          <div className="lp-sabo">
            {SABOTEURS.map((s, i) => (
              <div key={i} className="lp-sabo-item reveal" data-delay={String(i + 1)}>
                <div className="eyebrow on-dark">{s.label}</div>
                <div className="lp-sabo-name">{s.name}</div>
              </div>
            ))}
          </div>
          <p className="lp-bill reveal">
            {nb('Wielu liderów wierzy, że to właśnie ta presja napędza ich sukces. Tymczasem rachunek rośnie: napięcie w ciele, głowa, która nie wyłącza się wieczorem, i bliscy, przy których myślami nadal jesteś w pracy.')}
          </p>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="sec light lp-sec">
        <div className="wrap">
          <div className="lp-story">
            <div className="lp-story-photo reveal" role="img" aria-label="Krzysztof Wnęk" />
            <div className="lp-story-body reveal" data-delay="1">
              <div className="eyebrow">03 Kim jestem</div>
              <h2 className="lp-h2">Sam dobrze znam <span className="it">ten</span> schemat.</h2>
              <p>{nb('Nazywam się Krzysztof Wnęk. Przez ponad dwadzieścia lat pracowałem w twardym biznesie: od korporacji i dużych projektów IT po własną firmę. Znam stan, w którym na zewnątrz wszystko się zgadza, a w środku jedziesz na oparach.')}</p>
              <p>{nb('Dziś jako trener Fitnessu Mentalnego i antykruchości pomagam liderom zmienić paliwo, na którym jadą: z ciągłego napięcia i lęku przed zatrzymaniem na spokój, klarowność i pełną sprawczość.')}</p>
            </div>
          </div>
          <div className="lp-stats">
            {STATS.map((s, i) => (
              <div key={i} className="lp-stat reveal" data-delay={String(i)}>
                <div className="lp-stat-num">{s.num}</div>
                <div className="lp-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VSL */}
      <section className="sec dark lp-sec" id="wideo">
        <div className="wrap-narrow lp-vsl">
          <div className="lp-vsl-head reveal">
            <div className="eyebrow on-dark">04 Zobacz</div>
            <h2 className="lp-h2">Daj mi <span className="it">dwie minuty</span>.</h2>
            <p>{nb('Pokażę Ci, dlaczego napięcie nie znika nawet wtedy, gdy dowozisz kolejny duży cel, i co dokładnie sprawdzimy podczas naszego spotkania.')}</p>
          </div>
          <div className="reveal" data-delay="1">
            <LpVideo src="/sesja/vsl.mp4" poster="/krzysztof-wnek.jpg" label="Krzysztof Wnęk o sesji diagnozującej" />
          </div>
          <div className="lp-center reveal" data-delay="2">
            <a href={`#${CAL}`} className="btn btn-teal">{CTA} <span className="arrow">→</span></a>
          </div>
        </div>
      </section>

      {/* OPINIE */}
      <section className="sec dark lp-sec lp-testi">
        <div className="wrap">
          <div className="testi-head reveal">
            <div className="eyebrow on-dark">05 Opinie</div>
            <h2>Co mówią <span className="it">uczestnicy</span>.</h2>
          </div>
        </div>
        <TestimonialsCarousel slides={testimonials.length > 0 ? testimonials : undefined} />
      </section>

      {/* JAK WYGLĄDA ROZMOWA */}
      <section className="sec light lp-sec">
        <div className="wrap">
          <div className="lp-call">
            <div className="reveal">
              <div className="eyebrow">06 Jak wygląda rozmowa</div>
              <h2 className="lp-h2">30 minut, które <span className="it">porządkują</span> głowę.</h2>
              <p className="lp-call-desc">{nb('To zwykła, robocza rozmowa 1 na 1. Bez ogólników i bez sprzedażowej presji.')}</p>
            </div>
            <div className="reveal" data-delay="1">
              <div className="sabo-steps">
                {STEPS.map((s) => (
                  <div key={s.num} className="sabo-step">
                    <div className="n">{s.num}</div>
                    <div>
                      <div className="t">{s.title}</div>
                      <div className="d">{nb(s.desc)}</div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="lp-fair">
                {nb('Jeśli po rozmowie uznasz, że chcesz pójść dalej, krótko opowiem Ci o moim systemie pracy. Jeśli nie, wyjdziesz z jasną diagnozą i planem działania dla siebie.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KALENDARZ */}
      <section className="lp-cal" id={CAL}>
        <div className="lp-cal-inner">
          <div className="eyebrow">07 Wybierz termin</div>
          <h2 className="lp-h2">Porozmawiajmy.</h2>
          <p className="lp-cal-desc">
            {nb('Wybierz dogodny termin i odpowiedz krótko na dwa pytania, żebym mógł dobrze przygotować się do naszego spotkania.')}
          </p>
          <div className="umow-cal-title">Sesja diagnozująca · 30 min · online</div>
          <ZencalCalendar />
          <p className="umow-cal-alt">
            Wolisz napisać? <a href="mailto:do@krzysztofwnek.pl">do@krzysztofwnek.pl</a>, odpowiem w{' '}ciągu 24h.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec light lp-sec">
        <div className="wrap">
          <div className="lp-faq-head reveal">
            <div className="eyebrow">08 Pytania</div>
            <h2 className="lp-h2">Zanim wybierzesz <span className="it">termin</span>.</h2>
          </div>
          <FaqAccordion items={FAQ} />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="sec-tight dark lp-final">
        <div className="wrap-narrow lp-center">
          <h2 className="lp-h2 reveal">Nie czekaj na <span className="it">spokojniejszy tydzień</span>.</h2>
          <p className="reveal" data-delay="1">W biznesie taki rzadko przychodzi sam.</p>
          <a href={`#${CAL}`} className="btn btn-teal reveal" data-delay="2">{CTA} <span className="arrow">→</span></a>
        </div>
      </section>

      <LpStickyCta heroId="lp-hero" targetId={CAL} label={CTA} />
    </div>
  )
}
