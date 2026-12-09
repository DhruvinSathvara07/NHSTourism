import optimizedManifest from "../data/optimizedImages.json";

export interface CloudinaryVideoOptions {
	width?: number;
	quality?: "auto:eco" | "auto:good" | "auto:best";
}

export interface OptimizedImageEntry {
	width: number;
	height: number;
	mobileSrc: string;
	mobileWidth: number;
	mobileHeight: number;
}

const imageMap = optimizedManifest as Record<string, OptimizedImageEntry>;

/**
 * Returns responsive WebP attributes (`src`, `srcset`, `width`, `height`, and
 * fast mobile `preloadHref`) from the pre-built image optimization manifest.
 */
export function getResponsiveImage(
	rawSrc: string,
	fallbackWidth = 900,
	fallbackHeight = 600,
) {
	const entry = imageMap[rawSrc];
	const encodedFull = encodeURI(rawSrc);
	if (!entry) {
		return {
			src: encodedFull,
			srcset: undefined as string | undefined,
			width: fallbackWidth,
			height: fallbackHeight,
			preloadHref: encodedFull,
		};
	}
	const encodedMob = encodeURI(entry.mobileSrc);
	const srcset =
		entry.mobileWidth < entry.width
			? `${encodedMob} ${entry.mobileWidth}w, ${encodedFull} ${entry.width}w`
			: `${encodedMob} ${entry.mobileWidth}w`;
	return {
		src: entry.mobileWidth >= entry.width ? encodedMob : encodedFull,
		srcset,
		width: entry.width,
		height: entry.height,
		preloadHref: encodedMob,
	};
}

/**
 * Rewrites a Cloudinary video URL to serve an H.264 MP4 at a capped width and
 * automatic quality, turning multi-megabyte .mov/.mp4 uploads into fast-starting streams.
 */
export function optimizeCloudinaryVideo(
	url: string,
	{ width = 720, quality = "auto:good" }: CloudinaryVideoOptions = {},
): string {
	if (!url.includes("res.cloudinary.com") || !url.includes("/video/upload/")) {
		return url;
	}
	return url
		.replace(
			"/video/upload/",
			`/video/upload/f_mp4,vc_h264,ac_none,q_${quality},w_${width}/`,
		)
		.replace(/\.(mp4|mov)$/i, ".mp4");
}

/**
 * Generates a lightweight WebP poster frame from frame 0 of a Cloudinary video.
 * Optional height triggers c_fill for portrait/square mobile containers.
 */
export function cloudinaryVideoPoster(
	url: string,
	width = 640,
	height?: number,
	quality: "auto:eco" | "auto:good" | "auto:best" = "auto:good",
): string {
	if (!url.includes("res.cloudinary.com") || !url.includes("/video/upload/")) {
		return "";
	}
	const crop = height ? `,h_${height},c_fill,g_auto` : "";
	return url
		.replace("/video/upload/", `/video/upload/so_0,f_webp,q_${quality},w_${width}${crop}/`)
		.replace(/\.(mp4|mov)$/i, ".jpg");
}
