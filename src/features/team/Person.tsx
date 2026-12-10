import type { Member } from "@/types";
import { photoUrl } from "./registry";

interface PersonProps { female?: boolean; veil?: string; crop?: boolean; collar?: boolean; className?: string }

/** An illustrated person in a suit. `crop` shows head and shoulders only, as a default portrait. */
export function Person({ female, veil, crop, collar = true, className = "" }: PersonProps) {
  const box = crop ? (female ? "96 22 208 260" : "88 14 224 280") : "0 0 400 620";
  return (
    <svg className={"person " + className} viewBox={box} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="pg-suit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a4a45" /><stop offset="1" stopColor="#222c29" /></linearGradient>
        <linearGradient id="pg-skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecc4a3" /><stop offset="1" stopColor="#d6a580" /></linearGradient>
      </defs>
      {female && veil ? (
        /* A woman in abaya and niqab: black head cover and face veil, only the band of the eyes left open. */
        <>
          <defs><linearGradient id="pg-abaya" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#262b2a" /><stop offset="1" stopColor="#0f1211" /></linearGradient></defs>
          <path fill="url(#pg-abaya)" d="M54 620V388c0-48 34-76 80-90l40-14h52l40 14c46 14 80 42 80 90v232z" />
          <path fill="#141817" d="M112 156c0-80 38-126 88-126s88 46 88 126v108c0 30-16 50-40 58l-48 14-48-14c-24-8-40-28-40-58z" />
          <path fill="#1d2221" d="M200 50c37 0 58 27 58 67v16c0 46-26 82-58 82s-58-36-58-82v-16c0-40 21-67 58-67z" />
          <path fill="url(#pg-skin)" d="M156 108c14-7 29-10 44-10s30 3 44 10c3 10 3 20 0 30-14 5-29 8-44 8s-30-3-44-8c-3-10-3-20 0-30z" />
          <path fill="none" stroke="#0b0d0c" strokeWidth="2.4" strokeLinecap="round" d="M170 122c7-5 15-5 22 0M208 122c7-5 15-5 22 0" />
          <path fill="none" stroke="#2f3635" strokeWidth="1.6" strokeLinecap="round" d="M150 150c16 46 34 92 50 150M250 150c-16 46-34 92-50 150M126 250c6 30 14 52 30 70M274 250c-6 30-14 52-30 70" />
          <path fill="none" stroke="#000" strokeWidth="2" opacity=".2" d="M92 620V440M308 620V440" />
        </>
      ) : female ? (
        <>
          <path fill="#33241d" d="M116 152c0-76 36-120 84-120s84 44 84 120v126c0 20-12 32-26 32H142c-14 0-26-12-26-32z" />
          <path fill="url(#pg-suit)" d="M54 620V388c0-48 34-76 80-90l40-14 26 100 26-100 40 14c46 14 80 42 80 90v232z" />
          <path fill="#f6efe2" d="M172 272l28 112 28-112-8-26h-40z" />
          <path fill="url(#pg-skin)" d="M180 196h40v48c0 13-9 23-20 23s-20-10-20-23z" />
          <path fill="#000" opacity=".12" d="M180 214c12 13 28 13 40 0v-18h-40z" />
          <path fill="#1b2421" d="M168 272l32 112-50-56c-4-22 4-42 18-56zM232 272l-32 112 50-56c4-22-4-42-18-56z" />
          <path fill="url(#pg-skin)" d="M200 52c36 0 56 26 56 66v14c0 44-25 78-56 78s-56-34-56-78v-14c0-40 20-66 56-66z" />
          <path fill="#33241d" d="M142 140c-8-60 20-98 58-98s66 36 58 98c-8-32-30-54-62-60-10 24-30 46-54 60z" />
          {collar && <path fill="#fbf6ec" stroke="#d9d2c3" strokeWidth="1.2" strokeLinejoin="round" d="M181 238c4 14 10 24 19 32l-27 16c-6-12-8-26-6-40zM219 238c-4 14-10 24-19 32l27 16c6-12 8-26 6-40z" />}
          <circle cx="146" cy="340" r="6" fill="#e3c64a" />
          <path fill="none" stroke="#000" strokeWidth="2" opacity=".14" d="M92 620V440M308 620V440" />
        </>
      ) : (
        <>
          <path fill="url(#pg-suit)" d="M34 620V372c0-52 38-82 90-96l46-14 30 96 30-96 46 14c52 14 90 44 90 96v248z" />
          <path fill="#f7f8f7" d="M168 262l32 96 32-96-10-24h-44z" />
          <path fill="url(#pg-skin)" d="M176 194h48v46c0 14-11 24-24 24s-24-10-24-24z" />
          <path fill="#000" opacity=".13" d="M176 214c14 14 34 14 48 0v-20h-48z" />
          <path fill="#4D7F71" d="M190 266h20l-5 18h-10z" /><path fill="#44705f" d="M190 286h20l8 78-18 22-18-22z" /><path fill="#e3c64a" d="M187 322l26-9 1 10-27 9z" />
          <path fill="#1b2421" d="M164 262l36 96-54-46 10-20-18-10zM236 262l-36 96 54-46-10-20 18-10z" />
          {collar && <path fill="#fff" stroke="#d5d9d8" strokeWidth="1.2" strokeLinejoin="round" d="M178 238l22 30-28 18-8-36zM222 238l-22 30 28 18 8-36z" />}
          <path fill="#e3c64a" d="M258 410l10-12 8 9 9-10 9 13z" /><path fill="none" stroke="#000" strokeWidth="2" opacity=".2" d="M256 410h40" />
          <ellipse cx="137" cy="140" rx="9" ry="15" fill="#d6a580" /><ellipse cx="263" cy="140" rx="9" ry="15" fill="#d6a580" />
          <path fill="url(#pg-skin)" d="M200 44c40 0 62 28 62 70v16c0 46-28 80-62 80s-62-34-62-80v-16c0-42 22-70 62-70z" />
          <path fill="#26201e" d="M138 130c-8-60 22-96 62-96s70 36 62 96c-4-26-12-40-24-48-24 10-58 8-78-2-12 10-18 24-22 50z" />
          <path fill="none" stroke="#000" strokeWidth="2" opacity=".16" d="M74 620V430M326 620V430" />
        </>
      )}
    </svg>
  );
}


/** The member's photo, or the default illustrated portrait. */
export function Photo({ member }: { member: Member }) {
  const src = photoUrl(member);
  return src ? <img src={src} alt="" loading="lazy" decoding="async" /> : <Person female={member.gender === "f"} veil={member.veil} crop />;
}
