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

export default function Contacts() {
  return (
    <section className="@container relative z-10 flex flex-1 items-center px-9 pb-[clamp(696px,8vh,1000px)] pt-[clamp(8px,2vh,24px)]">
      <div
        className="
          mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(0,1fr)] items-center gap-[clamp(4px,1vh,4px)]
          @min-[900px]:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] @min-[900px]:gap-8
        "
      >
        {/* Text: 30%, left in columns, below the image in rows */}
        <div className="order-2 mx-auto w-full max-w-[640px] @min-[900px]:order-1 @min-[900px]:mx-0 @min-[900px]:max-w-none">
          <p className="mt-[clamp(1px,1.5vh,1px)] font-metropolis text-black text-center text-[clamp(0.875rem,min(2.1vw,2.1vh),1.375rem)] leading-relaxed">
            Whenever you need quality printing of any kind, call us at<br></br>
            -- we aim to be your business partner.<br></br>
            {/* <b>Contacts:</b><br></br> */}
            <b>Address</b>: Units 6 Paseo Alfonso, Brgy. Sta. Lucia,<br></br>
            Ortigas Ave. Ext., Rosario, Pasig City<br></br>
            <b>Telephone</b>: 7794-2338 | <b>Mobile</b>: 0945-408-4106<br></br>
            <b>Email</b>: pkjxeleritas@gmail.com / pkjprinting@yahoo.com
          </p>
        </div>

        {/* Image: 70%, right in columns, on top in rows */}
        <div className="order-1 min-w-0 @min-[900px]:order-2">
          <Image
            src="/data/vector_art/contacts.png"
            alt="Contacts"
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