import React, { useState, useEffect } from 'react';
import GiftCertificate from './components/GiftCertificate';
import Explosion from './components/Explosion';
import AudioPlayer from './components/AudioPlayer';
import { GYM_BACKGROUND_URL, GYM_VIDEO_URL, EXPLOSION_SOUND_URL, BACKGROUND_MUSIC_URL } from './constants';

type Step = 'LANDING' | 'PERSONALIZING' | 'EXPLODING' | 'CERTIFICATE';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('LANDING');
  const [recipientName, setRecipientName] = useState('');
  const [flash, setFlash] = useState(false);

  // Background Image Preload
  useEffect(() => {
    const img = new Image();
    img.src = GYM_BACKGROUND_URL;
  }, []);

  const handleStartPurchase = () => {
    setStep('PERSONALIZING');
  };

  const handleConfirmPurchase = () => {
    if (!recipientName) return;
    
    // Play Explosion Sound
    if (EXPLOSION_SOUND_URL) {
        const audio = new Audio(EXPLOSION_SOUND_URL);
        audio.volume = 0.6;
        audio.play().catch(err => console.error("Failed to play sound:", err));
    }
    
    // No AI generation needed anymore for the static message
    setStep('EXPLODING');
    
    // Animation Sequence
    setTimeout(() => {
        setFlash(true);
    }, 300);

    setTimeout(() => {
        setStep('CERTIFICATE');
    }, 400);

    setTimeout(() => {
        setFlash(false);
    }, 1200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden font-sans print:bg-white print:h-auto print:overflow-visible">
      
      {/* Dynamic Background (Hidden on Print) */}
      {/* Added grayscale to match the provided B&W gym image aesthetic */}
      <div 
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out print:hidden ${step === 'CERTIFICATE' ? 'opacity-20' : 'opacity-100'} grayscale brightness-75`}
      >
        {GYM_VIDEO_URL ? (
            <video 
                autoPlay 
                muted 
                loop 
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source src={GYM_VIDEO_URL} type="video/mp4" />
            </video>
        ) : (
            <div 
                className="absolute inset-0 animate-zoom"
                style={{
                  backgroundImage: `url(${GYM_BACKGROUND_URL})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
            />
        )}
        {/* Reduced overlay opacity (bg-black/40) so the facility is the first thing seen */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center p-4 print:p-0 print:block">
        
        {/* Step 1: Landing View (Offer Details) */}
        {step === 'LANDING' && (
             <div className="w-full max-w-lg flex flex-col items-center animate-fade-in">
                
                {/* Header */}
                <div className="text-center mb-6">
                     <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase italic tracking-tighter drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                        <span className="text-panther-red drop-shadow-[0_2px_10px_rgba(217,4,41,0.6)]">#WAT</span> <span className="text-white">We Are Together</span>
                    </h2>
                </div>

                {/* Offer Card */}
                <div className="w-full relative bg-black/80 backdrop-blur-xl border border-panther-red/40 rounded-2xl p-8 shadow-[0_0_60px_rgba(217,4,41,0.3)] overflow-hidden">
                     
                     {/* Badge */}
                     <div className="absolute top-4 right-4 z-20">
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 text-[#2ecc71] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-[0_0_15px_rgba(46,204,113,0.2)]">
                            Holiday Special
                        </div>
                     </div>

                     <div className="flex flex-col h-full text-center">
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-white uppercase leading-none mb-3 tracking-wide drop-shadow-md">
                            Holiday Training<br/>
                            <span className="text-panther-red">Gift Certificate</span>
                        </h1>
                        <p className="text-gray-300 font-sans text-sm md:text-base font-medium tracking-wide mb-6">
                            Panther Strength & Athletic Development
                        </p>

                        {/* Price Block */}
                        <div className="bg-white/5 rounded-xl p-6 mb-6 border border-white/10 relative overflow-hidden group">
                            <h3 className="text-white text-lg md:text-xl font-bold mb-3 uppercase tracking-wide relative z-10">
                                10 Semi-Private Training Sessions
                            </h3>
                            <div className="flex items-center justify-center gap-6 mb-2 relative z-10">
                                 <span className="text-gray-400 text-3xl line-through font-bold opacity-80">$450</span>
                                 <span className="text-panther-red text-6xl font-black font-display drop-shadow-[0_4px_8px_rgba(217,4,41,0.6)]">$225</span>
                            </div>
                            <p className="text-white/90 text-sm font-bold uppercase tracking-widest relative z-10">
                                This Week Only
                            </p>
                            <p className="text-panther-red font-display text-lg mt-2 font-bold uppercase tracking-wider relative z-10 animate-urgency [-webkit-text-stroke:1px_white] drop-shadow-sm">
                                Offer ends Friday, 12/19/25
                            </p>
                        </div>

                        {/* Feature List */}
                        <ul className="space-y-3 mb-8 px-2 text-left">
                             {[
                                 "Small-group coaching",
                                 "Strength, speed, and movement training",
                                 "Designed for grades 5–8",
                                 "Led by Coach Clarke M.Ed, CSCS"
                             ].map((item, i) => (
                                 <li key={i} className="flex items-start text-gray-200 text-sm md:text-base">
                                     <svg className="w-5 h-5 text-panther-red mr-3 mt-0.5 flex-shrink-0 drop-shadow-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                     </svg>
                                     <span className="leading-tight">{item}</span>
                                 </li>
                             ))}
                        </ul>

                        <button 
                            onClick={handleStartPurchase}
                            className="w-full bg-white hover:bg-panther-red hover:text-white text-black font-display font-bold text-lg uppercase py-4 rounded-lg transition-all duration-300 shadow-xl transform active:scale-95 tracking-widest"
                        >
                            [ Select Gift Certificate ]
                        </button>

                        <div className="mt-6 md:mt-8 text-center space-y-1">
                            <p className="text-gray-400 text-xs font-medium tracking-wide">
                                No payment required to generate the gift certificate.
                            </p>
                            <p className="text-gray-400 text-xs font-medium tracking-wide">
                                To purchase, 📧 Email Coach Clarke at <a href="mailto:bclarke@parktudor.org" className="text-inherit no-underline hover:text-white transition-colors">bclarke@parktudor.org</a> or 📱 call or text <a href="tel:3176794026" className="text-inherit no-underline hover:text-white transition-colors">317.679.4026</a>
                            </p>
                        </div>
                     </div>
                </div>
            </div>
        )}

        {/* Step 2: Personalization Modal */}
        {step === 'PERSONALIZING' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                <div className="w-full max-w-md bg-zinc-900 border-2 border-panther-red/30 rounded-2xl p-8 shadow-2xl relative">
                     <button 
                        onClick={() => setStep('LANDING')}
                        className="absolute top-4 right-4 text-gray-500 hover:text-white"
                     >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                     </button>

                     <h3 className="text-2xl font-display font-bold text-white uppercase mb-6 text-center">
                        Customize Certificate
                     </h3>
                     
                     <div className="space-y-6">
                        <div>
                            <label className="block text-gray-400 text-xs uppercase tracking-widest mb-2">
                                Athlete Name (Recipient)
                            </label>
                            <input 
                                type="text"
                                value={recipientName}
                                onChange={(e) => setRecipientName(e.target.value)}
                                placeholder="e.g. Jordan Smith"
                                className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-panther-red focus:ring-1 focus:ring-panther-red transition-all"
                                autoFocus
                            />
                        </div>

                        <button 
                            onClick={handleConfirmPurchase}
                            disabled={!recipientName}
                            className="w-full bg-panther-red hover:bg-red-700 text-white font-bold font-display uppercase text-lg py-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                        >
                            Reveal Gift Certificate
                        </button>

                        <div className="mt-4 text-center space-y-1">
                            <p className="text-gray-400 text-xs font-medium tracking-wide">
                                No payment required to generate the gift certificate.
                            </p>
                            <p className="text-gray-400 text-xs font-medium tracking-wide">
                                To purchase, 📧 Email Coach Clarke at <a href="mailto:bclarke@parktudor.org" className="text-inherit no-underline hover:text-white transition-colors">bclarke@parktudor.org</a> or 📱 call or text <a href="tel:3176794026" className="text-inherit no-underline hover:text-white transition-colors">317.679.4026</a>
                            </p>
                        </div>
                     </div>
                </div>
            </div>
        )}

        {/* Step 4: Final Certificate */}
        {step === 'CERTIFICATE' && (
            <div className="animate-fade-in w-full h-full flex items-center justify-center">
                <GiftCertificate 
                    recipientName={recipientName}
                    onPrint={handlePrint}
                />
            </div>
        )}

      </main>

      {/* Effects Layer */}
      <Explosion 
        trigger={step === 'EXPLODING'} 
        onComplete={() => {}} 
      />

      {/* Audio Player (Only renders if URL is set) */}
      {BACKGROUND_MUSIC_URL && <AudioPlayer />}

      {/* White Flash Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-[60] pointer-events-none transition-opacity duration-1000 ease-out print:hidden ${flash ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Footer / Watermark (Screen Only) */}
      <div className="fixed bottom-6 right-6 z-20 opacity-30 hidden md:block pointer-events-none print:hidden">
        <h3 className="text-white font-display font-bold text-2xl tracking-widest border-2 border-white px-2 py-1">PANTHER</h3>
      </div>

    </div>
  );
};

export default App;