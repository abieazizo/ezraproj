import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/components/ui-custom/SectionHeader";
import { listings } from "@/data/listings";

const neighborhoods = [
  {
    name: "Downtown Dubai",
    city: "Dubai",
    image:
      "/images/neighborhoods/neighborhood-01.svg",
  },
  {
    name: "Palm Jumeirah",
    city: "Dubai",
    image:
      "/images/neighborhoods/neighborhood-02.svg",
  },
  {
    name: "Dubai Marina",
    city: "Dubai",
    image:
      "/images/neighborhoods/neighborhood-03.svg",
  },
  {
    name: "Business Bay",
    city: "Dubai",
    image:
      "/images/neighborhoods/neighborhood-04.svg",
  },
  {
    name: "JVC",
    city: "Dubai",
    image:
      "/images/neighborhoods/neighborhood-05.svg",
  },
];

function getPropertyCount(neighborhoodName: string): number {
  const nameMap: Record<string, string[]> = {
    "Downtown Dubai": ["Downtown Dubai"],
    "Palm Jumeirah": ["Palm Jumeirah"],
    "Dubai Marina": ["Dubai Marina"],
    "Business Bay": ["Business Bay"],
    JVC: ["Jumeirah Village Circle", "JVC"],
  };
  const names = nameMap[neighborhoodName] || [neighborhoodName];
  return listings.filter((p) =>
    names.some(
      (n) => p.location.neighborhood.toLowerCase() === n.toLowerCase()
    )
  ).length;
}

export default function NeighborhoodGuide() {
  return (
    <section className="bg-brand-cream py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Neighborhoods"
          title="Explore Top Neighborhoods"
          action={{ label: "View All Areas", href: "/listings" }}
        />

        <div className="mt-12 flex gap-5 overflow-x-auto pb-4 scrollbar-hide">
          {neighborhoods.map((hood) => {
            const count = getPropertyCount(hood.name);
            return (
              <Link
                key={hood.name}
                href={`/listings?city=${encodeURIComponent(hood.city)}`}
                className="group relative w-72 h-96 flex-shrink-0 rounded-xl overflow-hidden border-2 border-transparent hover:border-brand-gold transition-all duration-300"
              >
                <Image
                  src={hood.image}
                  alt={hood.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="288px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-brand-gold text-sm font-medium">
                    {hood.city}
                  </p>
                  <h3 className="font-display text-xl text-white font-semibold mt-1">
                    {hood.name}
                  </h3>
                  <span className="inline-block mt-3 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs font-medium">
                    {count} {count === 1 ? "Property" : "Properties"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
