import Image from "next/image";

/**
 * Photorealistic Japanese temple, five-story pagoda, crimson sumi-e sun,
 * carved stone Komainu guardian lion, and blooming sakura footer backdrop
 * (Light + Dark theme variants with smooth mist veil for text contrast).
 */
export function FooterSketchBackdrop() {
  return (
    <div aria-hidden="true" className="footer-sketch-layer">
      <Image
        src="/images/footer-japan-sakura-light.jpg"
        alt=""
        fill
        sizes="100vw"
        unoptimized
        priority={false}
        className="footer-photo-bg footer-photo-light"
      />
      <Image
        src="/images/footer-japan-sakura-dark.jpg"
        alt=""
        fill
        sizes="100vw"
        unoptimized
        priority={false}
        className="footer-photo-bg footer-photo-dark"
      />

      {/* Soft paper readability veil fading behind footer text columns */}
      <div className="footer-sketch-veil" />
    </div>
  );
}
