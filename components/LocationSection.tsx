import { Phone } from "lucide-react";
import { Instagram } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="location" className="py-20 px-10 bg-[#4a0000] text-[#faf8f6]">
      <h2 className="text-4xl font-bold text-center mb-10">Find Us</h2>

      <div className="max-w-3xl mx-auto text-center space-y-4">
        <p className="text-lg">
          📌 <strong>19 شارع ميرت باشا، الإسماعيلية، قسم قصر النيل، محافظة القاهرة‬ 4272110</strong>
        </p>
      <a
          href="https://wa.me/201013414217" // replace with your WhatsApp number (country code + number)
          target="_blank"
          className="flex items-center justify-center gap-2 text-white hover:opacity-70"
        >
          <Phone className="w-6 h-6" />
          01013414217

        </a>
        <a href="https://www.instagram.com/eugeniecafe?igsh=MWcwMmhmb3dweGEzbw==&utm_source=qr"
         target="_blank"
         className="flex items-center justify-center gap-2 text-white hover:opacity-70">
           <Instagram className="w-6 h-6" />
           Instagram
        </a>

      </div>

     <div className="mt-10 flex justify-center">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13814.46968443914!2d31.247847817489607!3d30.047831860095407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145841ab864da31f%3A0xddbea47e43bdc4ad!2sEUG%C3%89NIE%20CAFE!5e0!3m2!1sar!2seg!4v1764975937413!5m2!1sar!2seg"
    className="w-3/4 h-72 rounded-xl shadow-md"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

    </section>
  );
}
