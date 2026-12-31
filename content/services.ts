import type { Lang } from "@/lib/i18n";

export type ServiceId = "maintenance" | "engine" | "climate" | "electrical" | "exhaust";

export const services: {
  id: ServiceId;
  name: Record<Lang, string>;
  items: Record<Lang, string>[];
}[] = [
  {
    "id": "maintenance",
    "name": {
      "en": "Standard Maintenance Services",
      "es": "Servicios de Mantenimiento Estándar"
    },
    "items": [
      {
        "en": "Factory Scheduled Maintenance",
        "es": "Mantenimiento Programado de Fábrica"
      },
      {
        "en": "30/60/90/120 Mile Services",
        "es": "Servicios de 30/60/90/120 Millas"
      },
      {
        "en": "Computer Diagnostics",
        "es": "Diagnóstico Informático"
      },
      {
        "en": "Oil Changes",
        "es": "Cambio de Aceite"
      },
      {
        "en": "Tune Ups",
        "es": "Puesta a Punto"
      },
      {
        "en": "Filter Replacements",
        "es": "Reemplazo de Filtros"
      },
      {
        "en": "Safety & Emissions Inspections",
        "es": "Inspecciones de Seguridad y Emisiones"
      },
      {
        "en": "Windshield Wiper Blades",
        "es": "Brazos de Limpiaparabrisas"
      },
      {
        "en": "Fluid Services",
        "es": "Servicios de Fluidos"
      },
      {
        "en": "Trip Inspections",
        "es": "Inspecciones de Viaje"
      },
      {
        "en": "Maintenance Inspections",
        "es": "Inspecciones de Mantenimiento"
      },
      {
        "en": "Check Engine Light Diagnostics & Repair",
        "es": "Diagnóstico y Reparación de Luz de Motor"
      },
      {
        "en": "Brake Repair & ABS Repair",
        "es": "Reparación de Frenos y ABS"
      },
      {
        "en": "Shocks & Struts Repair",
        "es": "Reparación de Amortiguadores y Struts"
      },
      {
        "en": "Chassis & Suspension Repair",
        "es": "Reparación de Chasis y Suspensión"
      },
      {
        "en": "Suspension & Steering Repair",
        "es": "Reparación de Suspensión y Dirección"
      }
    ]
  },
  {
    "id": "engine",
    "name": {
      "en": "Engine Services",
      "es": "Servicios de Motor"
    },
    "items": [
      {
        "en": "Engine Repair",
        "es": "Reparación de Motor"
      },
      {
        "en": "Engine Replacement",
        "es": "Reemplazo de Motor"
      },
      {
        "en": "Engine Performance Check",
        "es": "Chequeo de Rendimiento del Motor"
      },
      {
        "en": "Belt Replacement",
        "es": "Reemplazo de Correa"
      },
      {
        "en": "Hose Replacement",
        "es": "Reemplazo de Manguera"
      },
      {
        "en": "Cooling System Repair",
        "es": "Reparación de Sistema de Enfriamiento"
      },
      {
        "en": "Radiator Repair & Replacement",
        "es": "Reparación y Reemplazo de Radiador"
      },
      {
        "en": "Water Pump Repair & Replacement",
        "es": "Reparación y Reemplazo de Bomba de Agua"
      },
      {
        "en": "Drivability Diagnostics & Repair",
        "es": "Diagnóstico y Reparación de Manejo"
      },
      {
        "en": "Fuel Injection Repair & Service",
        "es": "Reparación y Servicio de Inyección de Combustible"
      },
      {
        "en": "Fuel System Repair & Maintenance",
        "es": "Reparación y Mantenimiento del Sistema de Combustible"
      },
      {
        "en": "Ignition System Repair & Maintenance",
        "es": "Reparación y Mantenimiento del Sistema de Encendido"
      }
    ]
  },
  {
    "id": "climate",
    "name": {
      "en": "Heating & Air Conditioner Repair",
      "es": "Reparación de Calefacción y Aire Acondicionado"
    },
    "items": [
      {
        "en": "Heating & Cooling System Diagnostics",
        "es": "Diagnóstico de Sistema de Calefacción y Enfriamiento"
      },
      {
        "en": "Auto Air Conditioning Repair & Service",
        "es": "Servicio y Reparación de Aire Acondicionado Automotriz"
      },
      {
        "en": "Heating System Repair & Service",
        "es": "Servicio y Reparación de Sistema de Calefacción"
      },
      {
        "en": "Belt Repair & Replacement",
        "es": "Reparación y Reemplazo de Correa"
      },
      {
        "en": "Compressor Repair & Replacement",
        "es": "Reparación y Reemplazo de Compresor"
      },
      {
        "en": "Evaporator Repair & Replacement",
        "es": "Reparación y Reemplazo de Evaporador"
      }
    ]
  },
  {
    "id": "electrical",
    "name": {
      "en": "Auto Electrical Services",
      "es": "Servicios Eléctricos para Automóviles"
    },
    "items": [
      {
        "en": "Electrical System Diagnostics & Repair",
        "es": "Diagnóstico y Reparación del Sistema Eléctrico"
      },
      {
        "en": "Alternator Repair & Replacement",
        "es": "Reparación y Reemplazo de Alternador"
      },
      {
        "en": "Starter Repair & Replacement",
        "es": "Reparación y Reemplazo de Arrancador"
      },
      {
        "en": "Windshield Wiper Repair",
        "es": "Reparación de Limpiaparabrisas"
      },
      {
        "en": "Power Lock Repair",
        "es": "Reparación de Bloqueo Eléctrico"
      },
      {
        "en": "Power Antenna Repair",
        "es": "Reparación de Antena Eléctrica"
      },
      {
        "en": "Power Steering Repair",
        "es": "Reparación de Dirección Asistida"
      },
      {
        "en": "Power Window Repair",
        "es": "Reparación de Ventanas Eléctricas"
      },
      {
        "en": "Power Accessory Repair",
        "es": "Reparación de Accesorios Eléctricos"
      },
      {
        "en": "Light Repair & Bulb Replacements",
        "es": "Reparación de Luces y Reemplazo de Bombillas"
      }
    ]
  },
  {
    "id": "exhaust",
    "name": {
      "en": "Exhaust Services",
      "es": "Servicios de Escape"
    },
    "items": [
      {
        "en": "Exhaust Repair & Replacement",
        "es": "Reparación y Reemplazo de Escape"
      },
      {
        "en": "Muffler Repair & Replacement",
        "es": "Reparación y Reemplazo de Silenciador"
      },
      {
        "en": "Tailpipe Repair & Replacement",
        "es": "Reparación y Reemplazo de Tubo de Escape"
      }
    ]
  }
];
