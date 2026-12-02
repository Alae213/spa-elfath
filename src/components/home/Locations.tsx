"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Location01Icon,
  ArrowUpRight01Icon,
  Building03Icon,
  FactoryIcon,
  Recycle01Icon,
  BedDoubleIcon,
  ThreadIcon,
} from "@hugeicons/core-free-icons";
import { useLocale } from "@/i18n/LocaleContext";

export interface FacilityLocation {
  id: string;
  pinNumber: number;
  name: string;
  role: string;
  city: string;
  facilityType: "headquarters" | "factory" | "recycling" | "fibers" | "mattress";
  address: string;
  mapUrl: string;
  lat: number;
  lng: number;
}

const FACILITY_ICONS: Record<FacilityLocation["facilityType"], typeof FactoryIcon> = {
  headquarters: Building03Icon,
  factory: FactoryIcon,
  fibers: ThreadIcon,
  mattress: BedDoubleIcon,
  recycling: Recycle01Icon,
};

const LOCATIONS: FacilityLocation[] = [
  {
    id: "headquarters",
    pinNumber: 1,
    name: "المديرية العامة",
    role: "المقر الرئيسي",
    facilityType: "headquarters",
    city: "الجزائر العاصمة",
    address: "بئر خادم، جنان سفاري، الجزائر العاصمة",
    mapUrl:
      "https://www.google.com/maps/place/%D8%B4%D8%B1%D9%83%D8%A9+%D8%B0%D8%A7%D8%AA+%D8%A3%D8%B3%D9%87%D9%85+%D8%A7%D9%84%D9%81%D8%AA%D8%AD+%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D8%B1%D9%8A%D8%A9+%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D8%A9%E2%80%AD/@36.7007869,3.042398,169m/data=!3m1!1e3!4m6!3m5!1s0x128fad00357647e9:0x44f34c7b6ba04639!8m2!3d36.7008051!4d3.0422347!16s%2Fg%2F11zkbsqsf4",
    lat: 36.7008051,
    lng: 3.0422347,
  },
  {
    id: "larbaa",
    pinNumber: 2,
    name: "وحدة الأربعاء",
    role: "مصنع الإسفنج والمفروشات",
    facilityType: "factory",
    city: "البليدة",
    address: "المنطقة الصناعية الأربعاء، ولاية البليدة",
    mapUrl:
      "https://www.google.com/maps/place/%D8%B4%D8%B1%D9%83%D8%A9+%D8%B0%D8%A7%D8%AA+%D8%A3%D8%B3%D9%87%D9%85+%D8%A7%D9%84%D9%81%D8%AA%D8%AD+%D9%81%D8%B1%D8%B9+%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D8%A7%D8%A1+SPA+EL+FATH+UNITE+LARBAA%E2%80%AD/@36.630017,3.1860806,338m/data=!3m1!1e3!4m6!3m5!1s0x128e579934e8595f:0xf479b1cc54434508!8m2!3d36.6297464!4d3.1862899!16s%2Fg%2F11s_rr11gq",
    lat: 36.6297464,
    lng: 3.1862899,
  },
  {
    id: "oran",
    pinNumber: 3,
    name: "وحدة وهران",
    role: "القطب الغربي والتوزيع",
    facilityType: "factory",
    city: "وهران",
    address: "المنطقة الصناعية، وهران",
    mapUrl:
      "https://www.google.com/maps/place/%D8%B4%D8%B1%D9%83%D8%A9+%D8%A7%D9%84%D9%81%D8%AA%D8%AD+%D8%B0%D8%A7%D8%AA+%D8%A7%D8%B3%D9%87%D9%85%E2%80%AD/@35.6831146,-0.5355816,21923m/data=!3m1!1e3!4m6!3m5!1s0xd7e612aff7e8573:0x8da873c7ae9c8063!8m2!3d35.6448446!4d-0.5601322!16s%2Fg%2F11t6_xc87q",
    lat: 35.6448446,
    lng: -0.5601322,
  },
  {
    id: "fibers",
    pinNumber: 4,
    name: "وحدة الألياف",
    role: "إنتاج الألياف والصوف الصناعي",
    facilityType: "fibers",
    city: "بريكة",
    address: "وحدة إنتاج الألياف والصوف الصناعي، بريكة",
    mapUrl:
      "https://www.google.com/maps/place/SPA+EL+FATH+BARIKA/@35.3669784,5.361699,344m/data=!3m1!1e3!4m6!3m5!1s0x12f4c1d13fea6161:0x514c033217981208!8m2!3d35.367413!4d5.3616889!16s%2Fg%2F11vl330ysp",
    lat: 35.367413,
    lng: 5.3616889,
  },
  {
    id: "unit-01",
    pinNumber: 5,
    name: "وحدة 01",
    role: "صناعة الإسفنج والمراتب",
    facilityType: "mattress",
    city: "بريكة",
    address: "المنطقة الصناعية، بريكة",
    mapUrl:
      "https://www.google.com/maps/place/SPA+EL+FATH+Unit%C3%A91/@35.3619597,5.3666109,86m/data=!3m1!1e3!4m6!3m5!1s0x12f4c1899e0a207f:0x9ba742ba8008530!8m2!3d35.3619781!4d5.3667975!16s%2Fg%2F11bvt4tt3d",
    lat: 35.3619781,
    lng: 5.3667975,
  },
  {
    id: "unit-02",
    pinNumber: 6,
    name: "وحدة 02",
    role: "صناعة المراتب والمفروشات",
    facilityType: "mattress",
    city: "بريكة",
    address: "المنطقة الصناعية، بريكة، الوحدة الثانية",
    mapUrl:
      "https://www.google.com/maps/place/35%C2%B021'44.6%22N+5%C2%B022'07.9%22E/@35.362389,5.368861,17z",
    lat: 35.362389,
    lng: 5.368861,
  },
  {
    id: "unit-03",
    pinNumber: 7,
    name: "وحدة 03 - الرسكلة",
    role: "إعادة تدوير البلاستيك",
    facilityType: "recycling",
    city: "بريكة",
    address: "وحدة إعادة تدوير البلاستيك، بريكة",
    mapUrl:
      "https://www.google.com/maps/place/FATH03/@35.3609514,5.369802,688m/data=!3m1!1e3!4m6!3m5!1s0x12f4c100423b8d03:0xae21b2b5601729b4!8m2!3d35.3605171!4d5.3725198!16s%2Fg%2F11y4853_bt",
    lat: 35.3605171,
    lng: 5.3725198,
  },
  {
    id: "unit-05",
    pinNumber: 8,
    name: "وحدة 05",
    role: "المجمع الصناعي بريكة",
    facilityType: "factory",
    city: "بريكة",
    address: "المنطقة الصناعية، بريكة، الوحدة الخامسة",
    mapUrl:
      "https://www.google.com/maps/place/35%C2%B022'05.9%22N+5%C2%B021'55.1%22E/@35.368306,5.365306,17z",
    lat: 35.368306,
    lng: 5.365306,
  },
];

export default function Locations() {
  const { dict } = useLocale();
  const locDict = dict.home.locations;
  const localizedLocations = LOCATIONS.map((unit) => {
    const tr = locDict.items.find((i) => i.id === unit.id);
    return tr ? { ...unit, ...tr } : unit;
  });

  const [activeId, setActiveId] = useState<string>(LOCATIONS[0].id);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = mapContainerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const activeUnit =
    localizedLocations.find((u) => u.id === activeId) ?? localizedLocations[0];

  const ActiveIcon = FACILITY_ICONS[activeUnit.facilityType];

  return (
    <section id="locations" className="relative w-full px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-stretch gap-10 md:gap-12">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-display styled-font text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {locDict.sectionTitle}
          </h2>
        </div>

        {/* Main Flex Layout: Map Embed & Facility Selector */}
        <div className="flex w-full flex-col-reverse items-stretch gap-6 md:flex-row md:items-start md:gap-8 lg:gap-10">
          {/* Facility List Selector */}
          <div className="flex w-full flex-col gap-2.5 md:w-80 md:shrink-0 lg:w-88">
            <div className="contact-scroll-body flex max-h-[620px] w-full flex-col gap-2 overflow-y-auto">
              {localizedLocations.map((unit) => {
                const isActive = unit.id === activeUnit.id;
                const IconComponent = FACILITY_ICONS[unit.facilityType];

                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setActiveId(unit.id)}
                    className={`flex w-full items-center gap-3.5 rounded-2xl p-3.5 text-start transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-neutral-800 text-white shadow-md"
                        : "bg-neutral-900 text-white/70 hover:bg-neutral-800/60 hover:text-white"
                    }`}
                  >
                    {/* Facility Icon Container */}
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isActive
                          ? "bg-white text-black"
                          : "bg-neutral-800 text-white/80"
                      }`}
                    >
                      <HugeiconsIcon icon={IconComponent} size={16} strokeWidth={1.5} />
                    </span>

                    {/* Unit Name Only */}
                    <span className="font-display styled-font text-sm font-bold text-white sm:text-base">
                      {unit.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Map & Details Container */}
          <div className="flex min-h-[500px] w-full flex-1 flex-col overflow-hidden rounded-3xl bg-neutral-900 shadow-xl md:min-h-[620px]">
            {/* Embedded Google Map (Deferred until near viewport) */}
            <div ref={mapContainerRef} className="relative flex flex-1 overflow-hidden">
              {shouldLoadMap ? (
                <iframe
                  title={`${locDict.mapTitlePrefix} ${activeUnit.name}`}
                  src={`https://maps.google.com/maps?q=${activeUnit.lat},${activeUnit.lng}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  className="h-full w-full min-h-[380px] flex-1 border-0 brightness-90 contrast-125 md:min-h-[500px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-full min-h-[380px] w-full flex-1 items-center justify-center bg-neutral-900 md:min-h-[500px]" />
              )}
            </div>

            {/* Bottom Bar: Active Location Info */}
            <div className="flex flex-col gap-3 bg-neutral-950 p-5 sm:p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                    <HugeiconsIcon icon={ActiveIcon} size={16} strokeWidth={1.5} />
                  </span>

                  <div className="flex items-baseline gap-2">
                    <h3 className="font-display styled-font text-lg font-bold text-white">
                      {activeUnit.name}
                    </h3>
                    <span className="text-xs text-white/60">
                      ({activeUnit.city})
                    </span>
                  </div>
                </div>

                {/* Direct Action: GPS Navigation Link */}
                <div className="flex items-center pt-1 sm:pt-0">
                  <a
                    href={activeUnit.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-black transition-colors hover:bg-white/90 sm:text-sm"
                  >
                    <span>{locDict.googleMapsBtn}</span>
                    <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2} />
                  </a>
                </div>
              </div>

              {/* Exact Physical Address */}
              <div className="flex items-center gap-1.5 text-xs text-white/70 sm:text-sm">
                <HugeiconsIcon
                  icon={Location01Icon}
                  size={14}
                  strokeWidth={1.5}
                  className="shrink-0 text-white/50"
                />
                <span>{activeUnit.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
