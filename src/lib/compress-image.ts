// Shrinks a photo in the browser before upload, to stay under Vercel's request
// body limit (~4.5 MB). Resizes to at most 1600px and re-encodes as JPEG.
// Falls back to the original file if anything goes wrong.
export function compressImage(file: File, maxDim = 1600, quality = 0.8): Promise<File> {
  return new Promise((resolve) => {
    // Skip non-images entirely
    if (!file.type.startsWith('image/')) {
      resolve(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        const { width, height } = img;
        const scale = Math.min(1, maxDim / Math.max(width, height));
        const targetW = Math.round(width * scale);
        const targetH = Math.round(height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(file);
              return;
            }
            // Always rewrite to .jpg so the backend gets a predictable type
            const baseName = file.name.replace(/\.[^.]+$/, '');
            const compressed = new File([blob], `${baseName}.jpg`, {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });
            // If compression actually made it bigger (rare for tiny files),
            // keep the original.
            resolve(compressed.size < file.size ? compressed : file);
          },
          'image/jpeg',
          quality
        );
      };
      img.onerror = () => resolve(file);
      img.src = e.target?.result as string;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}
