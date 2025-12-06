import { Phone } from "lucide-react"; // or use a WhatsApp SVG

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/201013414217" // replace with your WhatsApp number (international format)
      target="_blank"
      className="
        fixed
        bottom-6
        right-6
        bg-[#25D366]
        hover:bg-green-600
        text-white
        p-4
        rounded-full
        shadow-lg
        flex
        items-center
        justify-center
        transition
        duration-300
        z-50
      "
    >
      <Phone className="w-6 h-6" />
    </a>
  );
}
