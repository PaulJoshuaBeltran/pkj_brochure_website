// components/Body.tsx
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

export default function Services() {
  return (
    <section className="@container relative z-10 flex flex-1 items-center px-6 pb-[clamp(24px,8vh,80px)] pt-[clamp(8px,2vh,24px)]">
      <div
        className="
          mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(0,1fr)] items-center gap-[clamp(12px,3vh,32px)]
          @min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,5fr)] @min-[900px]:gap-8
        "
      >
        {/* Text: 30%, left in columns, below the image in rows */}
        <div className="order-2 mx-auto w-full max-w-[640px] @min-[900px]:order-1 @min-[900px]:mx-0 @min-[900px]:max-w-none">
          <p className="mt-[clamp(2px,1.5vh,2px)] font-metropolis text-[clamp(0.875rem,min(1.4vw,2.2vh),1.375rem)] leading-relaxed">
            We offer <b>graphic arts design services</b> and offset printing under one roof. Our services range from <b>conceptualization</b> and <b>design</b>, <b>desktop publishing</b>, and <b>offset printing</b>. Our services include printing of the following:<br></br>
          </p>
          <ol className="mt-[clamp(2px,1.5vh,2px)] font-metropolis text-[clamp(0.875rem,min(1.4vw,2.2vh),1.375rem)] leading-relaxed">
            <li>- Corporate brochures</li>
            <li>- Annual reports</li>
            <li>- Newsletters</li>
            <li>- Flyers/inserts</li>
            <li>- Posters</li>
            <li>- Packaging materials</li>
            <li>- Office forms</li>
            <li>- Invoices and receipts - BIR-accredited printer</li>
          </ol>
        </div>

        {/* Image: 70%, right in columns, on top in rows */}
        <div className="order-1 min-w-0 @min-[900px]:order-2">
          <Image
            src="/data/vector_art/services.png"
            alt="Services"
            width={0}
            height={0}
            sizes="(min-width: 900px) 70vw, 100vw"
            className="
              block h-auto w-full object-contain
              max-h-[max(100px,calc(85dvh-24rem))]
              @min-[900px]:max-h-[max(200px,calc(85dvh-5.5rem-8vh-3rem))]
            "
          />
        </div>
      </div>
    </section>
  );
}