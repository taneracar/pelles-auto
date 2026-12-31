import type { Lang } from "@/lib/i18n";

/**
 * Everything on the history page that has to come from the family.
 *
 * To fill something in:
 *   text   replace todo({...}) with { en: "...", es: "..." }
 *   photo  put the file in public/photos and set src: "/photos/name.jpg"
 *
 * Anything still marked todo shows as a labelled blank on the page.
 * The page stays out of Google and the sitemap until historyReady is true.
 */
export const historyReady = false;

type Text = Record<Lang, string>;
export type Fillable = Text & { todo?: true };
export type PhotoSlot = { src?: string; alt: Text; need: Text };

const todo = (t: Text): Fillable => ({ ...t, todo: true });

export const history = {
  title: { en: "Our history", es: "Nuestra historia" },
  lead: todo({
    en: "One or two sentences: when the shop opened, who opened it, and where.",
    es: "Una o dos frases: cuándo abrió el taller, quién lo abrió y dónde.",
  }),
  cover: {
    alt: { en: "Pelle's Automotive in its early years", es: "Pelle's Automotive en sus primeros años" },
    need: { en: "The oldest good photo of the shop", es: "La mejor foto antigua del taller" },
  } as PhotoSlot,

  founder: {
    title: { en: "How it started", es: "Cómo empezó" },
    paragraphs: [
      todo({
        en: "How Charlie got into cars, and what he did before the shop. 3 to 5 sentences.",
        es: "Cómo empezó Charlie con los autos y qué hacía antes del taller. De 3 a 5 frases.",
      }),
      todo({
        en: "Why he opened his own place, and what the first year was like. 3 to 5 sentences.",
        es: "Por qué abrió su propio taller y cómo fue el primer año. De 3 a 5 frases.",
      }),
    ],
    quote: todo({
      en: "One sentence in Charlie's own words about how he treats customers.",
      es: "Una frase de Charlie, en sus propias palabras, sobre cómo trata a sus clientes.",
    }),
    photo: {
      alt: { en: "Charlie Pelle in the shop", es: "Charlie Pelle en el taller" },
      need: { en: "Portrait of Charlie at work", es: "Retrato de Charlie trabajando" },
    } as PhotoSlot,
  },

  timelineTitle: { en: "Through the years", es: "A través de los años" },
  timeline: [
    {
      year: undefined as string | undefined,
      title: { en: "The shop opens", es: "Abre el taller" },
      text: todo({ en: "The first building, the first lift, the first customers.", es: "El primer local, el primer elevador, los primeros clientes." }),
      photo: { alt: { en: "The shop when it opened", es: "El taller cuando abrió" }, need: { en: "Opening day or the first building", es: "El día de apertura o el primer local" } } as PhotoSlot,
    },
    {
      year: undefined,
      title: { en: "The early team", es: "El primer equipo" },
      text: todo({ en: "Who joined first, and whether they are still here.", es: "Quién se unió primero y si sigue aquí." }),
      photo: { alt: { en: "The first team", es: "El primer equipo" }, need: { en: "Old photo of the crew", es: "Foto antigua del equipo" } } as PhotoSlot,
    },
    {
      year: undefined,
      title: { en: "Bracken Avenue", es: "Bracken Avenue" },
      text: todo({ en: "When the shop came to 36 Bracken Ave, or when it grew.", es: "Cuándo llegó el taller a 36 Bracken Ave, o cuándo creció." }),
      photo: { alt: { en: "36 Bracken Avenue", es: "36 Bracken Avenue" }, need: { en: "The building from the street", es: "El edificio desde la calle" } } as PhotoSlot,
    },
    {
      year: undefined,
      title: { en: "Today", es: "Hoy" },
      text: todo({ en: "How many people work here now, and what kind of cars come in.", es: "Cuántas personas trabajan aquí y qué autos llegan." }),
      photo: { alt: { en: "The shop today", es: "El taller hoy" }, need: { en: "The shop floor on a busy day", es: "El taller en un día ocupado" } } as PhotoSlot,
    },
  ] as { year?: string; title: Text; text: Fillable; photo: PhotoSlot }[],

  compare: {
    title: { en: "Then and now", es: "Antes y ahora" },
    text: { en: "Drag to compare.", es: "Deslice para comparar." },
    label: { en: "Move between the old and the new photo", es: "Mover entre la foto antigua y la nueva" },
    then: {
      alt: { en: "The shop years ago", es: "El taller hace años" },
      need: { en: "An old photo of the shop front", es: "Una foto antigua de la fachada" },
    } as PhotoSlot,
    now: {
      alt: { en: "The same spot today", es: "El mismo lugar hoy" },
      need: { en: "The same view, taken today", es: "La misma vista, tomada hoy" },
    } as PhotoSlot,
  },

  teamTitle: { en: "The people who fix your car", es: "Quienes reparan su auto" },
  team: [
    { name: "Charlie Pelle", role: todo({ en: "Role, years here", es: "Puesto, años aquí" }) },
    { name: undefined, role: todo({ en: "Role, years here", es: "Puesto, años aquí" }) },
    { name: undefined, role: todo({ en: "Role, years here", es: "Puesto, años aquí" }) },
    { name: undefined, role: todo({ en: "Role, years here", es: "Puesto, años aquí" }) },
  ] as { name?: string; role: Fillable; src?: string }[],
  teamPhoto: { en: "Portrait, same wall for everyone", es: "Retrato, la misma pared para todos" },
  nameNeeded: { en: "Name", es: "Nombre" },

  /** Shown on the home page. */
  teaser: todo({
    en: "Two sentences for the home page: the year it opened and what has stayed the same.",
    es: "Dos frases para la página de inicio: el año de apertura y lo que sigue igual.",
  }),
};
