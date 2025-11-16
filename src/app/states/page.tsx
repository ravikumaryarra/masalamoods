import Image from "next/image";
import Link from "next/link";

const states = [
  // -------- STATES (28) --------
  { name: "Andhra Pradesh", image: "/states/andhra.jpg" },
  { name: "Arunachal Pradesh", image: "/states/arunachal.jpg" },
  { name: "Assam", image: "/states/assam.jpg" },
  { name: "Bihar", image: "/states/bihar.jpg" },
  { name: "Chhattisgarh", image: "/states/chhattisgarh.jpg" },
  { name: "Goa", image: "/states/goa.jpg" },
  { name: "Gujarat", image: "/states/gujarat.jpg" },
  { name: "Haryana", image: "/states/haryana.jpg" },
  { name: "Himachal Pradesh", image: "/states/himachal.jpg" },
  { name: "Jharkhand", image: "/states/jharkhand.jpg" },
  { name: "Karnataka", image: "/states/karnataka.jpg" },
  { name: "Kerala", image: "/states/kerala.jpg" },
  { name: "Madhya Pradesh", image: "/states/madhyapradesh.jpg" },
  { name: "Maharashtra", image: "/states/maharashtra.jpg" },
  { name: "Manipur", image: "/states/manipur.jpg" },
  { name: "Meghalaya", image: "/states/meghalaya.jpg" },
  { name: "Mizoram", image: "/states/mizoram.jpg" },
  { name: "Nagaland", image: "/states/nagaland.jpg" },
  { name: "Odisha", image: "/states/odisha.jpg" },
  { name: "Punjab", image: "/states/punjab.jpg" },
  { name: "Rajasthan", image: "/states/rajasthan.jpg" },
  { name: "Sikkim", image: "/states/sikkim.jpg" },
  { name: "Tamil Nadu", image: "/states/tamilnadu.jpg" },
  { name: "Telangana", image: "/states/telangana.jpg" },
  { name: "Tripura", image: "/states/tripura.jpg" },
  { name: "Uttar Pradesh", image: "/states/uttarpradesh.jpg" },
  { name: "Uttarakhand", image: "/states/uttarakhand.jpg" },
  { name: "West Bengal", image: "/states/westbengal.jpg" },

  // -------- UNION TERRITORIES (8) --------
  { name: "Andaman and Nicobar Islands", image: "/states/andaman.jpg" },
  { name: "Chandigarh", image: "/states/chandigarh.jpg" },
  {
    name: "Dadra and Nagar Haveli and Daman & Diu",
    image: "/states/daman.jpg",
  },
  { name: "Delhi", image: "/states/delhi.jpg" },
  { name: "Jammu & Kashmir", image: "/states/jk.jpg" },
  { name: "Ladakh", image: "/states/ladakh.jpg" },
  { name: "Lakshadweep", image: "/states/lakshadweep.jpg" },
  { name: "Puducherry", image: "/states/puducherry.jpg" },
];

export default function StatesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      {/* Premium Rounded Gradient Container */}
      <div
        className="
          relative rounded-3xl px-8 py-12 
          shadow-lg border border-[rgba(255,247,237,0.6)]
          overflow-hidden
          bg-gradient-to-b 
          from-[rgba(255,247,237,0.55)] 
          to-[rgba(255,247,237,0.15)]
          backdrop-blur-sm
        "
      >
        {/* CONTENT */}
        <h1 className="text-3xl font-extrabold mb-10 text-[var(--mm-text)] text-center">
          Explore India by State & Union Territory
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {states.map((state) => {
            // SAFE + CLEAN SLUG
            const slug = state.name
              .toLowerCase()
              .replace(/&/g, "and")          // replace &
              .replace(/[^a-z0-9 ]/g, "")    // remove special characters
              .replace(/ +/g, "-")           // spaces -> hyphens
              .trim();

            return (
              <Link
                key={state.name}
                href={`/states/${slug}`}
                className="
                  relative rounded-2xl overflow-hidden shadow-md 
                  border border-[rgba(255,247,237,0.6)] 
                  hover:shadow-xl hover:scale-[1.04] 
                  transition-all duration-300 cursor-pointer
                  group block
                "
              >
                {/* Image */}
                <Image
                  src={state.image}
                  alt={state.name}
                  width={400}
                  height={250}
                  className="
                    object-cover w-full h-40 
                    group-hover:scale-150 transition-transform duration-700
                  "
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.20)] to-[rgba(0,0,0,0.35)]"></div>

                {/* Text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-semibold text-lg drop-shadow-md text-center px-2">
                    {state.name}
                  </span>
                </div>
              </Link>
            );
          })}

        </div>
      </div>

    </div>
  );
}
