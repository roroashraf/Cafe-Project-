export default function Navbar() {
  return (
   <nav className="flex justify-between items-center p-6 bg-[#5B0000] shadow-lg">
      <h2 className="text-2xl font-bold text-white">ּٵﯡڃــٻــڼــېْ</h2>
      <div className="flex gap-6 text-lg">
        <a href="/" className="hover:text-gray-300 text-white">Home</a>
        <a href="/about" className="hover:text-gray-300 text-white">About Us</a>
        <a href="/menu" className="hover:text-gray-300 text-white">Menu</a>
        
        
      </div>
    </nav>
  );
}
