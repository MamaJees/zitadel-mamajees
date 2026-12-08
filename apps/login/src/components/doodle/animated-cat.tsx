import catStatic from "@/assets/doodles/cat-static.png";
import catAnimated from "@/assets/doodles/cat.png";

/** Animated cat APNG. Reduced-motion users get the static first frame. Imported so Next bundles it under basePath. */
export function AnimatedCat({ className = "" }: { className?: string }) {
  return (
    <picture className={`doodle-cat pointer-events-none ${className}`} aria-hidden>
      <source srcSet={catStatic.src} media="(prefers-reduced-motion: reduce)" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={catAnimated.src}
        alt=""
        width={catAnimated.width}
        height={catAnimated.height}
        className="h-full w-full object-contain"
      />
    </picture>
  );
}
