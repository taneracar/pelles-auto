import type { Lang } from "@/lib/i18n";

/** Overall score on SureCritic, copied by hand: update all three together. */
export const score = { average: 5, count: 1184, checked: "2026-12-31" };

/** Customer reviews carried over from the previous site (source: SureCritic). */
export const reviews: { name: string; place?: string; car: string; text: Record<Lang, string> }[] = [
  {
    name: "Rick S.", place: "Exton, PA", car: "Ford F-150",
    text: {
      en: "Charlie Pelle and his crew always do an incredible job with repairs or simple advice. They don’t upsell you in something you don’t need. Great, honest work!",
      es: "¡Charlie Pelle y su equipo siempre hacen un trabajo increíble con reparaciones o simples consejos! No te venden algo que no necesitas. ¡Un trabajo honesto y excelente!",
    },
  },
  {
    name: "Tony M.", car: "Dodge Pickup",
    text: {
      en: "What a great shop! My Dodge Ram passenger axle had gone bad. They fit me into their schedule, allowed me to supply the parts, and repaired it at half the cost of the dealership.",
      es: "¡Qué gran taller! El eje del pasajero de mi Dodge Ram estaba dañado. Me hicieron un espacio en su agenda, me permitieron suministrar las piezas y lo repararon a la mitad del costo del concesionario.",
    },
  },
  {
    name: "John N.", place: "Malvern, PA", car: "Dodge Pickup",
    text: {
      en: "I feel comfortable taking my car to Pelle's for inspection knowing he and his team won't try to perform unnecessary repairs (e.g. cabin filter, air filter, wiper blades, coolant flush) like dealerships and the chain mechanics are trained to do.",
      es: "Me siento cómodo llevando mi automóvil a Pelle's para inspección, sabiendo que él y su equipo no intentarán realizar reparaciones innecesarias (por ejemplo, filtro de cabina, filtro de aire, limpiaparabrisas, purga de refrigerante) como suelen hacer los concesionarios y cadenas de mecánicos.",
    },
  },
  {
    name: "Jody M.", place: "Downingtown, PA", car: "Toyota Tacoma",
    text: {
      en: "The only mechanic I will go to or send anyone!! Not too many mechanics are honest. This is the only place that I will recommend to anyone.",
      es: "¡El único mecánico al que iré o enviaré a alguien! No hay muchos mecánicos honestos. Este es el único lugar que recomendaré a cualquiera.",
    },
  },
  {
    name: "Barry C.", place: "Malvern, PA", car: "Ford F-150",
    text: {
      en: "Outstanding service and repair! Always trust Charlie and mechanics with all my vehicles and service. Very reliable and reasonable prices for great service! Highly recommend them for all your vehicle needs!",
      es: "¡Servicio y reparación sobresalientes! Siempre confío en Charlie y sus mecánicos para todos mis vehículos y servicios. ¡Precios muy razonables y un gran servicio! ¡Los recomiendo encarecidamente para todas sus necesidades vehiculares!",
    },
  },
];
