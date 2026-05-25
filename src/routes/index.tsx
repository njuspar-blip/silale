import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Clock, Star, ExternalLink, Utensils } from "lucide-react";
import heroChicken from "../assets/hero-chicken.jpg";
import menuChicken from "../assets/menu-chicken.jpg";
import menuBurger from "../assets/menu-burger.jpg";
import menuKebab from "../assets/menu-kebab.jpg";
import menuFries from "../assets/menu-fries.jpg";
import menuNuggets from "../assets/menu-nuggets.jpg";
import menuSalad from "../assets/menu-salad.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Traški vištiena – Greitas maistas Šilalėje" },
      {
        name: "description",
        content:
          "Traški vištiena Šilalėje – traški kepta vištiena, mėsainiai, kebabai ir gruzdintos bulvytės. Dariaus ir Girėno g. 16. Užsisakyk internetu.",
      },
    ],
  }),
});

const ORDER_URL = "https://www.meniu.lt/restaurant/traski-vistiena";
const PHONE = "+37067869060";
const ADDRESS = "Dariaus ir Girėno g. 16, Šilalė, 75128";
const MAP_EMBED =
  "https://www.google.com/maps?q=Dariaus%20ir%20Gir%C4%97no%20g.%2016%2C%20%C5%A0ilal%C4%97&output=embed";
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Dariaus+ir+Gireno+16+Silale";

const menu = [
  {
    name: "Traški vištiena",
    desc: "Mūsų firminis patiekalas – traški, sultinga kepta vištiena.",
    price: "nuo 5,90 €",
    img: menuChicken,
  },
  {
    name: "Mėsainiai",
    desc: "Sultingi mėsainiai su šviežiomis daržovėmis ir firminiu padažu.",
    price: "nuo 4,50 €",
    img: menuBurger,
  },
  {
    name: "Kebabai",
    desc: "Kepta vištiena lavaše su daržovėmis ir padažu.",
    price: "nuo 5,50 €",
    img: menuKebab,
  },
  {
    name: "Gruzdintos bulvytės",
    desc: "Auksinės, traškios bulvytės su pasirinktu padažu.",
    price: "nuo 2,50 €",
    img: menuFries,
  },
  {
    name: "Vištienos kąsneliai",
    desc: "Traškūs kąsneliai su dviem pasirinktais padažais.",
    price: "nuo 4,20 €",
    img: menuNuggets,
  },
  {
    name: "Salotos su vištiena",
    desc: "Šviežios salotos su keptos vištienos juostelėmis.",
    price: "nuo 4,90 €",
    img: menuSalad,
  },
];

const hours = [
  ["Pirmadienis", "08:30 – 19:30"],
  ["Antradienis", "08:30 – 19:30"],
  ["Trečiadienis", "08:30 – 19:30"],
  ["Ketvirtadienis", "08:30 – 19:30"],
  ["Penktadienis", "08:30 – 19:30"],
  ["Šeštadienis", "09:00 – 19:30"],
  ["Sekmadienis", "10:00 – 18:00"],
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#" className="flex items-center gap-2 font-bold text-primary">
            <Utensils className="size-5" />
            <span>Traški vištiena</span>
          </a>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#meniu" className="hover:text-primary">Meniu</a>
            <a href="#info" className="hover:text-primary">Informacija</a>
            <a href="#kontaktai" className="hover:text-primary">Kontaktai</a>
          </nav>
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
          >
            Užsakyti <ExternalLink className="size-3.5" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/40 px-3 py-1 text-xs font-semibold text-accent-foreground">
              <Star className="size-3.5 fill-current" /> 4,4 / 5 · 237 atsiliepimai
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
              Traški vištiena.
              <br />
              <span className="text-primary">Skanu Šilalėje.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              Šviežiai paruoštas greitas maistas – traški kepta vištiena,
              mėsainiai, kebabai ir bulvytės. Užeik arba užsisakyk internetu.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:opacity-90"
              >
                Užsakyti internetu <ExternalLink className="size-4" />
              </a>
              <a
                href="#meniu"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-semibold transition hover:bg-secondary"
              >
                Žiūrėti meniu
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4 text-primary" /> Šiandien 08:30–19:30
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-primary" /> Dariaus ir Girėno g. 16
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 via-accent/30 to-transparent blur-2xl" />
            <img
              src={heroChicken}
              alt="Traški kepta vištiena ant lėkštės"
              width={1600}
              height={1024}
              className="w-full rounded-[1.5rem] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="meniu" className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Meniu
              </p>
              <h2 className="mt-1 text-3xl font-bold md:text-4xl">
                Mūsų populiariausi patiekalai
              </h2>
            </div>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm font-semibold text-primary hover:underline md:inline-flex md:items-center md:gap-1"
            >
              Pilnas meniu <ExternalLink className="size-3.5" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {menu.map((item) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border/60 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold">{item.name}</h3>
                    <span className="shrink-0 text-sm font-semibold text-primary">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
            >
              Pilnas meniu <ExternalLink className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Info + Map */}
      <section id="info" className="py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Informacija
            </p>
            <h2 className="mt-1 text-3xl font-bold md:text-4xl">Mus rasite čia</h2>
            <p className="mt-4 text-muted-foreground">
              Esame Šilalės centre. Patogu užsukti pietų, pasiimti maisto į
              kelią arba užsisakyti internetu.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 text-primary" />
                <div>
                  <div className="font-semibold">Adresas</div>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {ADDRESS}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 text-primary" />
                <div>
                  <div className="font-semibold">Telefonas</div>
                  <a
                    href={`tel:${PHONE}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    +370 678 69060
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 text-primary" />
                <div className="w-full">
                  <div className="font-semibold">Darbo laikas</div>
                  <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm text-muted-foreground">
                    {hours.map(([day, time]) => (
                      <div key={day} className="contents">
                        <dt>{day}</dt>
                        <dd className="text-right tabular-nums">{time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-border/60">
            <iframe
              title="Traški vištiena žemėlapyje"
              src={MAP_EMBED}
              className="aspect-square w-full md:aspect-auto md:h-full md:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="kontaktai"
        className="relative overflow-hidden bg-primary text-primary-foreground"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-20">
          <h2 className="text-3xl font-bold md:text-4xl">
            Alkanas? Užsakyk per kelias minutes.
          </h2>
          <p className="mx-auto mt-3 max-w-xl opacity-90">
            Skambink arba užsisakyk internetu – tavo užsakymas bus paruoštas
            greitai.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 font-semibold text-foreground shadow-lg transition hover:opacity-90"
            >
              Užsakyti internetu <ExternalLink className="size-4" />
            </a>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold transition hover:bg-primary-foreground/10"
            >
              <Phone className="size-4" /> +370 678 69060
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Utensils className="size-4 text-primary" />
            Traški vištiena
          </div>
          <div>© {new Date().getFullYear()} Traški vištiena · Šilalė</div>
        </div>
      </footer>
    </div>
  );
}
