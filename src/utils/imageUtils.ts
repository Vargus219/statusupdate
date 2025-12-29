/**
 * Image Utilities
 * Handles Google Drive image URL formatting to bypass CORS issues
 */

/**
 * Formats a Google Drive sharing URL to use the thumbnail API
 * This bypasses cross-origin embedding restrictions
 *
 * @param url - Google Drive sharing URL (e.g., https://drive.google.com/file/d/FILE_ID/view)
 * @returns Formatted thumbnail URL or original URL if not a Google Drive link
 *
 * @example
 * formatImageUrl('https://drive.google.com/file/d/1ABC123/view')
 * // Returns: 'https://drive.google.com/thumbnail?id=1ABC123&sz=w1000'
 */
export const formatImageUrl = (url: string): string => {
  // Check if this is a Google Drive URL
  const drivePattern = /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/;
  const match = url.match(drivePattern);

  if (match && match[1]) {
    const fileId = match[1];
    // Use thumbnail API with high resolution (w1000 = 1000px width)
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
  }

  // Return original URL if not a Google Drive link
  return url;
};

/**
 * Preloads an image to ensure it's cached before displaying
 * Useful for preventing layout shifts and ensuring smooth transitions
 *
 * @param url - Image URL to preload
 * @returns Promise that resolves when image is loaded
 */
export const preloadImage = (url: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = formatImageUrl(url);
  });
};

/**
 * Batch preload multiple images
 *
 * @param urls - Array of image URLs to preload
 * @returns Promise that resolves when all images are loaded
 */
export const preloadImages = async (urls: string[]): Promise<void> => {
  await Promise.all(urls.map(url => preloadImage(url)));
};
