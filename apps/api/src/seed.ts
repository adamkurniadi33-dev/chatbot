import { db } from "./db";
import { culinarySpots } from "./db/schema";

const culinaryItems = [
    {
        name: "Selat Solo Mbak Lies",
        rating: 4.7,
        description: "Perpaduan kuliner Jawa dan Belanda yang otentik. Daging sapi empuk (bistik) disajikan dengan kuah segar manis gurih, wortel, buncis, kentang goreng, dan mayones buatan sendiri. Interior unik dengan keramik piring di dinding.",
        location: "Jl. Yudhistira No.9, Serengan",
        openingHours: "08:00 - 18:00 WIB",
        priceRange: "Rp 25.000 - Rp 50.000",
        tags: ["Legendaris"],
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAF3ckai6s07WdkYCHF0MjSljdfJI0dY5bTEH_ZB6Okxs0z8eJHzH56md_XWQcyu4NA5-pW-sTFxs1kqrOi1RPCR7O6JfgbIi-JUspFhK6IpXRsjaH2xgfGWfO_letSCTJnvusB8xRAJwz86GGnapFRLJwfLYEbZY9rlbrYK76mogkptJZ0svNdbAu2UBcA8Wo7dT34SnX8qx8X10Y5lbEshyLgwyZDKEeN3s3JYugOPXBR8imwj9OhxfkMWCMZvAlEjFsMxIe15nhU",
        imageAlt: "Close up of a plate of Selat Solo with beef, vegetables, and egg in dark sauce"
    },
    {
        name: "Tengkleng Klewer Bu Edi",
        rating: 4.8,
        description: "Sup tulang kambing dengan kuah santan encer yang kaya rempah pedas. Disajikan dengan cara tradisional dipincuk daun pisang di bawah Gapura Pasar Klewer. Sensasi menggerogoti tulang yang nikmat.",
        location: "Gapura Pasar Klewer",
        openingHours: "12:00 - Habis",
        priceRange: "Rp 30.000 - Rp 50.000",
        tags: [],
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuASroA2A5PpEdAIswTVhBJIztN6jbENu9eJlE1zH4tGs_MWwn7mHjaQ4lZFNKv1JEtUtrLikNZvpLhwBAvt2iLk_UjSHWw_U7yXwM1YdC-0tVoFeV1wc7Te1NztOAc9_rhwEXgLD9kn_Y_5v4qs0C3FJAbJckBjnWm0Bs1DRWt6HlSr-xFBepceMmhfN4-sLQm-wEdrAUbYh2tJZR0oFxaLIkBPortbV1vrLSFRkXnP_u2v6hkXvHR0fV4hh2fLw1O2aOY1TguUfpmp",
        imageAlt: "Spicy goat bone soup known as Tengkleng served in a traditional bowl"
    },
    {
        name: "Serabi Notosuman Ny. Lidia",
        rating: 4.9,
        description: "Oleh-oleh wajib khas Solo. Kue beras dengan santan kental yang dimasak dalam wajan tanah liat kecil di atas arang. Tersedia rasa original dan coklat yang lumer di mulut. Selalu disajikan hangat.",
        location: "Jl. Moh. Yamin No.28",
        openingHours: "05:00 - 16:00 WIB",
        priceRange: "Rp 30.000 / kotak",
        tags: ["Camilan"],
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjozXcYPpeDD5Xmi83BoKLPtftXVtMFk17Xmvllw1kXiX9zAqMNgmkvHt-XkNVelFc2S2Ww-ESNAFnlWry4URbwIFtt2fEXkDwBndeEYpN-PADDG2qKll-80kPDQwGuNBr350zytFo1_WSUcorQDVtUOksAk2NmNzoYZm6dlER4BSjQYcyLwvXI78IQO76XZUeQDpNjIQUBq0tQuPhwn2hvSdSk8GRYhnBBKDU0HGv6mqK4UcSNu08PSwIX4Ak9ezZ9R9LuNVMNEXB",
        imageAlt: "Traditional Serabi pancakes wrapped in green banana leaves"
    },
    {
        name: "Nasi Liwet Wongso Lemu",
        rating: 4.5,
        description: "Kuliner malam ikonik Solo. Nasi gurih dimasak santan dengan sayur labu siam, suwiran ayam opor, telur pindang, dan kumut (santan kental). Suasana lesehan diiringi musik sinden tradisional.",
        location: "Jl. Teuku Umar, Keprabon",
        openingHours: "16:00 - 01:00 WIB",
        priceRange: "Rp 20.000 - Rp 40.000",
        tags: [],
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrwTzXDsIpE99VIgdtjXQov7DMTOI9txMFTef-cCh9JHKAb1giuvG5vl4Nizj8MBRJ_9mgb8cKy3VRZXy6gAbLhACFumgERiTvN1KYauTKLXSe6uB82pUXn5wylofOski6y0eTM1HNDFTxGoVrylU9JzBWgRuVTYkNTl8hvKrxtVMZV3UMwfVFbsrCGR0cNYtsEMCOOOAndzhdvNRbitGXnruuDWuxup_Hvn7VAcCDu6z7gYSBCg7544DvPRw7fZOX7T-PGX4l8_wX",
        imageAlt: "Nasi Liwet Solo served on banana leaf with chicken and vegetables"
    }
];

async function main() {
    console.log("Seeding started...");
    try {
        await db.insert(culinarySpots).values(culinaryItems);
        console.log("Seeding completed!");
    } catch (error) {
        console.error("Seeding failed:", error);
    }
    process.exit(0);
}

main();
