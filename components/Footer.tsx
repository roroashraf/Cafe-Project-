import { Instagram } from "lucide-react";
import { Phone } from "lucide-react";
export default function Footer() {
  return (
    <footer className="py-10 bg-[#2b2b2b] text-white text-center mt-10">
      <h3 className="text-xl font-bold mb-3">ּٵﯡڃــٻــڼــېْ</h3>

      <div className="flex justify-center gap-6 text-lg mb-4">
        
        <a href="https://www.instagram.com/eugeniecafe?igsh=MWcwMmhmb3dweGEzbw==&utm_source=qr" target="_blank" className="hover:opacity-70">
           <Instagram className="w-6 h-6" />
          
        </a>
        <a
          href="https://wa.me/201013414217" // replace with your WhatsApp number (country code + number)
          target="_blank"
          className="flex items-center gap-2 hover:opacity-70"
        >
          <Phone className="w-6 h-6" />
          WhatsApp
        </a>
      </div>


      <p className="text-sm opacity-70">© 2025 EUGÉNIE CAFE. All rights reserved.</p>
    </footer>
  );
}
