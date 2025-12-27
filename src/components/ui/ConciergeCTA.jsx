import { MessageCircle, Phone } from 'lucide-react';
import logoImg from '../../assets/logo.png';

function ConciergeCTA() {
  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center p-4 sm:p-6 lg:p-8 relative">
      
      {/* Subtle ambient radial lights - preserved */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,46,0.08),transparent_50%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(212,175,55,0.05),transparent_50%)] pointer-events-none"></div>

      {/* Main content - Perfect mobile alignment */}
      <div className="w-full max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-3xl relative text-center space-y-6 sm:space-y-8 lg:space-y-10 px-2">
        
        {/* Logo section - Perfect alignment across all screens */}
        <div className="flex flex-col items-center justify-center space-y-2 sm:space-y-3 py-4 sm:py-6">
          <div className="relative mx-auto w-32 sm:w-48 md:w-56 lg:w-64">
            <img
              src={logoImg}
              alt="X9 Concierge Logo"
              className="w-full h-auto object-contain drop-shadow-md"
            />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-700/50 to-transparent mx-[calc(50%-64px)] sm:mx-[calc(50%-96px)] md:mx-[calc(50%-112px)] lg:mx-[calc(50%-128px)]"></div>
          </div>
          <p className="text-stone-400 text-xs sm:text-sm md:text-base tracking-[0.3em] uppercase font-light leading-tight px-2">
            Redifine Time
          </p>
        </div>

        {/* Heading + subtext - Perfect responsive */}
        <div className="space-y-3 sm:space-y-4 px-2 sm:px-4 md:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif text-stone-100 font-light leading-tight tracking-tight px-1">
            Your request begins here
          </h2>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-stone-400 font-light max-w-sm sm:max-w-md mx-auto leading-relaxed px-2">
            Direct. Private. Immediate.
          </p>
        </div>

        {/* Action buttons - ORIGINAL UI, FULLY WORKING */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center w-full max-w-xs sm:max-w-md mx-auto pt-4 sm:pt-6 px-2">
          
          {/* WhatsApp - Original styling, works perfectly */}
          <a
            href="https://wa.me/919036354901"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full sm:w-1/2 px-6 py-4 min-h-[48px] bg-gradient-to-br from-amber-800 to-yellow-900 text-amber-50 rounded-sm font-light tracking-wide text-sm overflow-hidden flex items-center justify-center gap-3 transition-all duration-200 ease-out hover:shadow-[0_10px_30px_rgba(217,119,6,0.35)] hover:scale-[1.03] active:scale-[0.97] active:shadow-[0_5px_15px_rgba(217,119,6,0.25)] focus:outline-none focus:ring-2 focus:ring-amber-700/50 pointer-events-auto z-10 touch-none select-none"
          >
            <MessageCircle className="relative w-4 h-4 flex-shrink-0 z-20" strokeWidth={1.5} />
            <span className="relative z-20">Message Concierge</span>
          </a>

          {/* Call - Original styling, works perfectly */}
          <a
            href="tel:+919036354901"
            className="group relative w-full sm:w-1/2 px-6 py-4 min-h-[48px] bg-gradient-to-br from-amber-800 to-yellow-900 text-amber-50 rounded-sm font-light tracking-wide text-sm overflow-hidden flex items-center justify-center gap-3 transition-all duration-200 ease-out hover:shadow-[0_10px_30px_rgba(217,119,6,0.35)] hover:scale-[1.03] active:scale-[0.97] active:shadow-[0_5px_15px_rgba(217,119,6,0.25)] focus:outline-none focus:ring-2 focus:ring-amber-700/50 pointer-events-auto z-10 touch-none select-none"
          >
            <Phone className="relative w-4 h-4 flex-shrink-0 z-20" strokeWidth={1.5} />
            <span className="relative z-20">Call Concierge</span>
          </a>
        </div>

        {/* Footer whisper - Perfect center */}
        <p className="pt-6 sm:pt-8 md:pt-10 text-stone-600 text-[10px] sm:text-xs md:text-sm tracking-[0.2em] uppercase font-light px-4 leading-tight">
          One tap away
        </p>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-900/20 to-transparent"></div>
    </div>
  );
}

export default ConciergeCTA;
