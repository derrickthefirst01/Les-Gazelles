import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { photoSrcSet } from '../../lib/photos';

export default function ResponsiveImage({
  image,
  alt = '',
  className = '',
  imgClassName = '',
  sizes = '100vw',
  priority = false,
  showErrorLabel = true,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imageRef = useRef(null);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
    const img = imageRef.current;
    if (img?.complete && img.naturalWidth > 0 && img.getAttribute('src') === image?.w800) {
      setLoaded(true);
    }
  }, [image?.url]);

  if (!image || failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-navy ${className}`}
        role="img"
        aria-label={failed ? 'This photograph could not be loaded' : 'Photograph placeholder'}
      >
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(244,166,42,0.45) 0, transparent 45%), radial-gradient(circle at 80% 70%, rgba(39,168,117,0.35) 0, transparent 50%)',
          }}
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-center gap-2 px-4 text-center text-white/55">
          <ImageOff size={22} strokeWidth={1.4} aria-hidden="true" />
          {failed && showErrorLabel ? (
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
              Photo unavailable
            </span>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-navy/10 ${className}`}>
      {image.blurDataURL ? (
        <img
          src={image.blurDataURL}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-xl transition-opacity duration-700 ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
        />
      ) : null}

      <img
        ref={imageRef}
        src={image.w800}
        srcSet={photoSrcSet(image)}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`relative h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />

      {!loaded ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="h-full w-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      ) : null}
    </div>
  );
}
