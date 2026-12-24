import PhotoCard from './PhotoCard';

export default function GalleryGrid({ photos, onOpen, featureFirst = true }) {
  return (
    <div className="grid auto-rows-[215px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[200px] lg:grid-cols-4 lg:auto-rows-[205px]">
      {photos.map((photo, index) => {
        const featured = featureFirst && index === 0 && photos.length >= 3;
        return (
          <div
            key={photo.id}
            className={featured ? 'sm:col-span-2 sm:row-span-2' : ''}
          >
            <PhotoCard
              photo={photo}
              onOpen={() => onOpen?.(photo)}
              priority={index === 0}
              sizes={
                featured
                  ? '(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw'
                  : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'
              }
            />
          </div>
        );
      })}
    </div>
  );
}
