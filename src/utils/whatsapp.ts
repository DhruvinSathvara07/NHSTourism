export const WHATSAPP_NUMBER = "971559607765";
export const WHATSAPP_DISPLAY = "+971 559607765";

export const DEFAULT_WHATSAPP_MESSAGE =
	"Hey NHS Tourism! I would like to book a tour. Share available packages and details.";

/**
 * Universal WhatsApp link (opens WhatsApp Web on desktop, WhatsApp app on Android & iPhone).
 */
export function getWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
