// components/Introduction.tsx
import Image from "next/image";

/*
 * >= 900px container: 2 columns -> text (30%) left, image (70%) right
 * <  900px container: 2 rows    -> image on top, text below
 * Everything is vertically centered between the header and the bottom margin.
 * The image keeps its ratio: width fills its column, height is capped so it
 * never pushes past the viewport (object-contain letterboxes if capped).
 *
 * Bottom margin (medium): pb-[clamp(24px,8vh,80px)]
 */

export default function Introduction() {
  return (
    <section className="@container relative z-10 flex flex-1 items-center px-6 pb-[clamp(24px,8vh,80px)] pt-[clamp(8px,2vh,24px)]">
      <div
        className="
          mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(0,1fr)] items-center gap-[clamp(12px,3vh,32px)]
          @min-[900px]:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] @min-[900px]:gap-8
        "
      >
        {/* Text: 30%, left in columns, below the image in rows */}
        <div className="order-2 mx-auto w-full max-w-[640px] @min-[900px]:order-1 @min-[900px]:mx-0 @min-[900px]:max-w-none">
          <h1 className="font-metropolis text-[clamp(1.5rem,min(3vw,5vh),3.5rem)] font-bold leading-tight">
            PKJ-XELERITAS DESIGNS &amp; PRINTS
          </h1>
          <p className="mt-[clamp(8px,1.5vh,16px)] font-metropolis text-[clamp(0.875rem,min(1.4vw,2.2vh),1.375rem)] font-light leading-relaxed">
            is a full-service commercial printing company registered at the
          </p>
          <b className="mt-[clamp(8px,1.5vh,16px)] font-metropolis text-[clamp(0.875rem,min(1.4vw,2.2vh),1.375rem)] font-bold leading-relaxed">
            Department of Trade and Industry.
          </b>
        </div>

        {/* Image: 70%, right in columns, on top in rows */}
        <div className="order-1 min-w-0 @min-[900px]:order-2">
          <Image
            src="/data/vector_art/introduction.png"
            alt="Introduction"
            width={0}
            height={0}
            sizes="(min-width: 900px) 70vw, 100vw"
            className="
              block h-auto w-full object-contain
              max-h-[max(160px,calc(100dvh-24rem))]
              @min-[900px]:max-h-[max(200px,calc(100dvh-5.5rem-8vh-3rem))]
            "
          />
        </div>
      </div>
    </section>
  );
}