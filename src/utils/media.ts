export interface CloudinaryVideoOptions {
	width?: number;
	quality?: "auto:eco" | "auto:good" | "auto:best";
}

/**
 * Rewrites a Cloudinary video URL to serve an H.264 MP4 at a capped width and
 * automatic quality, turning multi-megabyte .mov/.mp4 uploads into fast-starting streams.
 */
export function optimizeCloudinaryVideo(
	url: string,
	{ width = 640, quality = "auto:eco" }: CloudinaryVideoOptions = {},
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
): string {
	if (!url.includes("res.cloudinary.com") || !url.includes("/video/upload/")) {
		return "";
	}
	const crop = height ? `,h_${height},c_fill,g_auto` : "";
	return url
		.replace("/video/upload/", `/video/upload/so_0,f_webp,q_auto:eco,w_${width}${crop}/`)
		.replace(/\.(mp4|mov)$/i, ".jpg");
}
