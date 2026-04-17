import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#0F5C4C] text-white py-10 mt-auto">
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        
        
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
          KeenKeeper
        </h2>

        
        <p className="text-emerald-100 mt-3 text-xs md:text-[14px] max-w-md mx-auto leading-relaxed">
          Your personal shelf of meaningful connections.<br />
          Browse, tend, and nurture the relationships that matter most.
        </p>

       
        <div className="mt-6 md:mt-8">
          
          <p className="uppercase text-[10px] md:text-xs tracking-widest text-emerald-200 mb-4 md:mb-6">
            Social Links
          </p>

          <div className="flex justify-center gap-4 md:gap-6">
            
            <a href="#" className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-xl md:rounded-2xl transition hover:scale-110">
              <FaFacebook size={18} />
            </a>

            <a href="#" className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-xl md:rounded-2xl transition hover:scale-110">
              <FaInstagram size={18} />
            </a>

            <a href="#" className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-xl md:rounded-2xl transition hover:scale-110">
              <FaXTwitter size={18} />
            </a>

          </div>
        </div>

       
        <div className="border-t border-emerald-700 mt-10 md:mt-16 pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between text-xs md:text-sm text-emerald-200 gap-4">
          
         
          <p className="text-center md:text-left">
            © 2026 KeenKeeper. All rights reserved.
          </p>

         
          <div className="flex flex-wrap justify-center md:justify-end gap-3 md:gap-6">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition">
              Cookies
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;