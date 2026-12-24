export function photoSrcSet(image) {
  if (!image) return undefined;
  return `${image.w400} 400w, ${image.w800} 800w, ${image.w1600} 1600w`;
}

export function formatPhotoDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatUpdatedAt(value) {
  if (!value) return '';
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

export function pickPhoto(photos, category, fallbackIndex = 0) {
  if (!photos || photos.length === 0) return null;
  const match = photos.find((photo) => photo.category === category);
  if (match) return match;
  return photos[fallbackIndex % photos.length];
}

export function countByCategory(photos) {
  return (photos || []).reduce((counts, photo) => {
    counts[photo.category] = (counts[photo.category] || 0) + 1;
    return counts;
  }, {});
}
