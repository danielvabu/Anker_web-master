import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BannerOficinasProps {
  language: "en" | "es";
}

const countries = [
  { name: "Colombia", image: "https://cdn-icons-png.flaticon.com/128/16022/16022037.png?text=Colombia", link: "/" },
  { name: "Panamá", image: "https://cdn-icons-png.flaticon.com/512/16022/16022508.png?text=Panama", link: "/panama" },
  { name: "México", image: "https://cdn-icons-png.flaticon.com/128/16022/16022432.png?text=Mexico", link: "/mexico" },
  { name: "Guatemala", image: "https://cdn-icons-png.flaticon.com/128/16022/16022177.png?text=Guatemala", link: "/guatemala" },
  { name: "Costa Rica", image: "https://cdn-icons-png.flaticon.com/512/16022/16022039.png?text=Costa+Rica", link: "/costa_rica" },
];

const BannerOficinas = ({ language }: BannerOficinasProps) => {
  // Translated texts based on language prop
  const badgeText = language === "en" ? "International Network" : "Red Internacional";
  const headingText = language === "en" ? "International Presence" : "Presencia Internacional";

  return (
    <section className="w-full bg-gradient-to-br from-[#0F4B66] via-[#166A91] to-[#1C89BB] py-8 relative overflow-hidden">
      {/* Maritime wave background effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-[100%] h-[100%] rounded-full bg-[#54B7E5]/20 blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/2 w-[100%] h-[100%] rounded-full bg-[#7FC9EC]/20 blur-3xl" />
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="absolute bottom-0 opacity-10">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-[#54B7E5]/20 text-blue-100 text-sm font-medium mb-2">
            {badgeText}
          </span>
          <h2 className="text-4xl font-bold text-white mb-2">{headingText}</h2>
          <div className="w-20 h-1 bg-[#36BFB6] mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {countries.map((country) => (
            <Link
              key={country.name}
              href={country.link}
              className="group transform transition hover:scale-105"
            >
              <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 border border-white/10 transition duration-300 shadow-lg shadow-blue-900/10">
                <div className="w-20 h-20 rounded-full bg-white/90 p-2 shadow-lg mb-3 flex items-center justify-center">
                  <Image
                    src={country.image}
                    alt={country.name}
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                </div>
                <span className="text-white font-medium group-hover:text-[#4ECDC4] transition">
                  {country.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BannerOficinas;