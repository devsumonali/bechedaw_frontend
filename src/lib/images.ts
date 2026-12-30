export const fallbackImage = '/images/home/image_1.webp';

/** Older records store only a file name for artwork that ships with the site. */
export const imageUrl = (image?: string | null) => {
    if (!image) return fallbackImage;
    if (/^(?:https?:|data:image\/|blob:|\/)/i.test(image)) return image;
    return `/images/home/${image}`;
};

const load = (url: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('This picture could not be read. Try another file.'));
        image.src = url;
    });

/** Shrinks a photo in the browser, so a large phone picture uploads quickly. */
export async function compressImage(file: File, maxSide = 1200, maxLength = 1_000_000) {
    if (!/^image\/(png|jpe?g|webp)$/.test(file.type))
        throw new Error('Choose a PNG, JPEG, or WebP picture.');
    if (file.size > 15_000_000) throw new Error('Choose a picture smaller than 15 MB.');
    const source = URL.createObjectURL(file);
    try {
        const image = await load(source);
        let side = maxSide;
        for (let quality = 0.84; quality >= 0.4; quality -= 0.11) {
            const scale = Math.min(1, side / Math.max(image.width, image.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            const context = canvas.getContext('2d');
            if (!context) break;
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            const result = canvas.toDataURL('image/jpeg', quality);
            if (result.length <= maxLength) return result;
            side = Math.round(side * 0.85);
        }
        throw new Error('This picture is too detailed to upload. Try a smaller one.');
    } finally {
        URL.revokeObjectURL(source);
    }
}

/** Reads an identity document. PDFs are kept as they are; pictures are made smaller. */
export async function readDocument(file: File) {
    if (file.type !== 'application/pdf') return compressImage(file, 1800, 2_800_000);
    if (file.size > 2_000_000) throw new Error('Choose a PDF smaller than 2 MB.');
    return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('This file could not be read.'));
        reader.readAsDataURL(file);
    });
}
