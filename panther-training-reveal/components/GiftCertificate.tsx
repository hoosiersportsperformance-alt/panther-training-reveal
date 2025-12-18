import React, { useState, useEffect } from 'react';

interface Props {
  recipientName: string;
  onPrint: () => void;
}

const GiftCertificate: React.FC<Props> = ({ recipientName, onPrint }) => {
  const [layout, setLayout] = useState<'landscape' | 'portrait'>('landscape');

  // Dynamically inject print layout styles based on selection
  useEffect(() => {
    const styleId = 'print-orientation-style';
    let style = document.getElementById(styleId) as HTMLStyleElement;
    
    if (!style) {
      style = document.createElement('style');
      style.id = styleId;
      document.head.appendChild(style);
    }

    style.innerHTML = `
      @media print {
        @page {
          size: ${layout};
          margin: 0mm;
        }
      }
    `;
  }, [layout]);

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center p-4 print:p-0 print:block">
      
      {/* Layout Controls (Screen Only) */}
      <div className="mb-6 flex gap-4 print:hidden animate-fade-in z-20">
        <span className="text-gray-500 font-sans uppercase text-[10px] tracking-[0.2em] flex items-center font-bold">Print Layout</span>
        <div className="flex bg-zinc-900 border border-zinc-700 rounded-full p-1 shadow-2xl">
            <button
                onClick={() => setLayout('landscape')}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    layout === 'landscape' ? 'bg-panther-red text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
            >
                Landscape
            </button>
            <button
                onClick={() => setLayout('portrait')}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    layout === 'portrait' ? 'bg-panther-red text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
            >
                Portrait
            </button>
        </div>
      </div>
      
      {/* Certificate Container */}
      <div className={`
        relative 
        bg-zinc-900 text-white 
        border-[6px] border-panther-red 
        shadow-[0_0_80px_rgba(217,4,41,0.4)]
        flex flex-col items-center justify-between
        transition-all duration-500 ease-in-out
        print:bg-white print:text-black print:border-[12px] print:border-black print:shadow-none 
        print:fixed print:inset-0 print:z-[100] print:m-0 print:box-border print:w-full print:h-full print:aspect-auto
        ${layout === 'landscape' 
            ? 'w-full max-w-4xl aspect-[1.4/1] md:aspect-[1.6/1] p-8 md:p-12' 
            : 'w-full max-w-2xl aspect-[1/1.3] p-10 md:p-16'
        }
      `}>
        
        {/* Decorative Corners for Screen */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-white/20 m-4 print:border-black print:w-24 print:h-24 print:m-8" />
        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-white/20 m-4 print:border-black print:w-24 print:h-24 print:m-8" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-white/20 m-4 print:border-black print:w-24 print:h-24 print:m-8" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-white/20 m-4 print:border-black print:w-24 print:h-24 print:m-8" />

        {/* Branding */}
        <div className={`text-center space-y-2 mt-2 relative z-10 ${layout === 'portrait' ? 'print:mt-20' : 'print:mt-16'}`}>
          <h2 className="text-panther-red font-display font-bold text-xl md:text-2xl tracking-[0.2em] uppercase print:text-black print:text-lg">
            Panther Strength & Athletic Development
          </h2>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tighter uppercase print:text-black print:text-7xl">
            Training Gift Certificate
          </h1>
        </div>

        {/* Recipient Section */}
        <div className="flex-1 flex flex-col items-center justify-center w-full my-4 relative z-10">
          <p className="text-gray-400 font-serif italic text-lg mb-2 print:text-gray-600 print:text-xl">Presented To</p>
          <div className="w-full max-w-2xl border-b-2 border-white/30 print:border-black/50 mb-6 print:mb-10 print:max-w-3xl">
            <h3 className="text-4xl md:text-6xl font-display text-center pb-2 text-white print:text-black capitalize print:text-6xl">
              {recipientName || "Future Athlete"}
            </h3>
          </div>
          
          {/* Static Inspirational Message */}
          <div className="w-full max-w-3xl text-center space-y-4 px-4 print:space-y-6">
             <p className="text-white/90 text-lg md:text-xl font-sans font-medium leading-relaxed print:text-black print:text-2xl">
                This is your moment. Your journey continues here.
             </p>
             <p className="text-white/80 text-sm md:text-base font-sans leading-relaxed print:text-black max-w-2xl mx-auto print:text-lg print:max-w-4xl">
                Step into Panther Training with purpose, embrace the work, trust the process, and continue building the strength, confidence, and habits that set you apart.
             </p>
             <p className="text-panther-red font-display font-bold text-xl md:text-2xl tracking-[0.15em] uppercase pt-2 print:text-black print:font-extrabold print:text-3xl">
                We Are Together
             </p>
          </div>
        </div>

        {/* Details Section */}
        <div className={`
            w-full grid grid-cols-1 md:grid-cols-2 gap-8 text-center border-t border-white/10 pt-6 print:border-black/20 print:grid-cols-2 relative z-10
            ${layout === 'portrait' ? 'print:mb-20 print:gap-12' : 'print:mb-12 print:mt-auto'}
        `}>
           <div className="space-y-1">
              <p className="text-gray-400 text-xs uppercase tracking-widest print:text-gray-600 print:text-sm">Package Details</p>
              <p className="text-2xl font-bold font-display uppercase print:text-black print:text-3xl">10 Semi-Private Sessions</p>
              <p className="text-white/70 print:text-black/70 print:text-lg">Valid for Grades 5–8</p>
           </div>
           <div className="space-y-1">
              <p className="text-gray-400 text-xs uppercase tracking-widest print:text-gray-600 print:text-sm">Performance Director</p>
              <p className="text-xl font-bold font-display uppercase print:text-black print:text-3xl">Coach Clarke M.Ed, CSCS</p>
              <p className="text-white/70 print:text-black/70 print:text-lg">Panther Athletic Performance</p>
           </div>
        </div>

        {/* Validation / Footer */}
        <div className="mt-6 text-center print:absolute print:bottom-4 print:left-0 print:right-0">
            <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] print:text-black/50 print:text-xs">
                Authorized Panther Training Facility • Park Tudor
            </p>
        </div>
      </div>

      {/* Action Buttons (Hidden on Print) */}
      <div className="mt-8 flex gap-4 print:hidden animate-fade-in pb-10">
        <button 
          onClick={onPrint}
          className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors shadow-lg flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print {layout === 'landscape' ? 'Landscape' : 'Portrait'}
        </button>
      </div>

    </div>
  );
};

export default GiftCertificate;