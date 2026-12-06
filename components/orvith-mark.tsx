import Image from 'next/image';
import { ORVITH_MARK_PNG, ORVITH_MARK_SVG } from '@/lib/orvith-mark-data';

const SVG_SRC = `data:image/svg+xml;base64,${ORVITH_MARK_SVG}`;

const pngSrc = (density: keyof typeof ORVITH_MARK_PNG) => `data:image/png;base64,${ORVITH_MARK_PNG[density]}`;

const PNG_SOURCES = [
  { media: '(max-resolution: 1.05dppx), (-webkit-max-device-pixel-ratio: 1.05)', density: '1' },
  { media: '(min-resolution: 1.2dppx) and (max-resolution: 1.3dppx)', density: '1.25' },
  { media: '(min-resolution: 1.45dppx) and (max-resolution: 1.55dppx)', density: '1.5' },
  { media: '(min-resolution: 1.7dppx) and (max-resolution: 1.8dppx)', density: '1.75' },
] as const;

export function OrvithMark() {
  return (
    <>
      <picture className="orvith-mark-dark">
        {PNG_SOURCES.map(({ media, density }) => (
          <source key={density} media={media} srcSet={pngSrc(density)} />
        ))}
        <Image className="orvith-mark" src={SVG_SRC} width={32} height={24} alt="" aria-hidden="true" draggable={false} loading="eager" unoptimized />
      </picture>
      <Image className="orvith-mark orvith-mark-light" src={SVG_SRC} width={32} height={24} alt="" aria-hidden="true" draggable={false} loading="eager" unoptimized />
    </>
  );
}
