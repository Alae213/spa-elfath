"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon, Call02Icon } from "@hugeicons/core-free-icons";

interface LocationUnit {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  mapQuery: string;
}

const LOCATIONS: LocationUnit[] = [
  {
    id: "headquarters",
    name: "المديرية العامة",
    city: "الجزائر العاصمة",
    address: "بئر خادم، جنان سفاري، الجزائر العاصمة",
    phone: "0550 95 11 14",
    mapQuery: "Bir Khadem, Algiers, Algeria",
  },
  {
    id: "larbaa",
    name: "وحدة الأربعاء",
    city: "البليدة",
    address: "المنطقة الصناعية الأربعاء، ولاية البليدة",
    phone: "0560 56 01 43",
    mapQuery: "Larbaa, Blida, Algeria",
  },
  {
    id: "oran",
    name: "وحدة وهران",
    city: "وهران",
    address: "المنطقة الصناعية السانية، وهران",
    phone: "0555 05 37 15",
    mapQuery: "Es Senia, Oran, Algeria",
  },
  {
    id: "fibers",
    name: "وحدة الألياف",
    city: "بريكة - باتنة",
    address: "وحدة إنتاج الألياف والصوف الصناعي، بريكة، باتنة",
    phone: "0561 73 84 59",
    mapQuery: "Barika, Batna, Algeria",
  },
  {
    id: "unit-01",
    name: "وحدة 01",
    city: "بريكة - باتنة",
    address: "بريكة، الوحدة الأولى، ولاية باتنة",
    phone: "0555 02 78 77",
    mapQuery: "Barika, Batna, Algeria",
  },
  {
    id: "unit-02",
    name: "وحدة 02",
    city: "بريكة - باتنة",
    address: "بريكة، الوحدة الثانية، ولاية باتنة",
    phone: "0561 73 84 59",
    mapQuery: "Barika, Batna, Algeria",
  },
  {
    id: "unit-03",
    name: "وحدة 03 - الرسكلة",
    city: "بريكة - باتنة",
    address: "وحدة إعادة تدوير البلاستيك، بريكة، باتنة",
    phone: "0560 25 59 51",
    mapQuery: "Barika, Batna, Algeria",
  },
  {
    id: "unit-05",
    name: "وحدة 05",
    city: "بريكة - باتنة",
    address: "بريكة، الوحدة الخامسة، ولاية باتنة",
    phone: "0560 25 19 40",
    mapQuery: "Barika, Batna, Algeria",
  },
  {
    id: "construction",
    name: "وحدة المقاولتية",
    city: "بريكة - باتنة",
    address: "فرع الأشغال العمومية وكراء العتاد، بريكة، باتنة",
    phone: "0560 08 98 69",
    mapQuery: "Barika, Batna, Algeria",
  },
];

export default function Locations() {
  const [activeUnit, setActiveUnit] = useState<LocationUnit>(LOCATIONS[0]);

  return (
    <section id="locations" className="relative w-full px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-stretch gap-10 md:gap-14">
        {/* Main Flex Layout: Map Card (Left in RTL row) & Buttons/Titles (Right in RTL row) */}
        <div className="flex w-full flex-col-reverse items-stretch justify-between gap-8 md:flex-row md:items-start md:gap-10 lg:gap-12">
          {/* Map Preview Card (Left side in RTL) */}
          <div className="relative flex min-h-[380px] w-full flex-1 flex-col overflow-hidden rounded-3xl bg-neutral-900 shadow-xl md:min-h-[520px]">
            {/* Interactive Google Maps Iframe */}
            <iframe
              title={`خريطة ${activeUnit.name}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                activeUnit.mapQuery
              )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              className="h-full w-full min-h-[380px] flex-1 border-0 brightness-90 contrast-125 md:min-h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Unit Details Overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col gap-2 rounded-2xl bg-neutral-950/85 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="flex flex-col gap-1">
                <span className="font-display styled-font text-base font-bold text-white sm:text-lg">
                  {activeUnit.name} ({activeUnit.city})
                </span>
                <span className="flex items-center gap-1.5 text-xs text-white/70 sm:text-sm">
                  <HugeiconsIcon icon={Location01Icon} size={14} strokeWidth={1.5} />
                  {activeUnit.address}
                </span>
              </div>

              {/* Call Link */}
              <a
                href={`tel:${activeUnit.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/20 sm:text-sm"
              >
                <HugeiconsIcon icon={Call02Icon} size={14} strokeWidth={1.5} />
                <span dir="ltr">{activeUnit.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Area: Headline, Subtitle, & Location Pill Buttons */}
          <div className="flex w-full flex-col items-start gap-6 md:w-80 md:shrink-0 lg:w-96">
            {/* Title & Subtitle */}
            <div className="flex flex-col items-start gap-2">
              <h2 className="font-display styled-font text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                مواقعنا
              </h2>
              <p className="text-sm text-white/70 sm:text-base">
                نوفر توصيل مجاني لكل الولايات
              </p>
            </div>

            {/* List of Location Pill Buttons */}
            <div className="flex w-full flex-col gap-2.5">
              {LOCATIONS.map((unit) => {
                const isActive = unit.id === activeUnit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setActiveUnit(unit)}
                    className={`relative flex w-full items-center justify-start rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-neutral-700 text-white shadow-md"
                        : "bg-neutral-900 text-white/70 hover:bg-neutral-800 hover:text-white"
                    }`}
                  >
                    <span>{unit.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
