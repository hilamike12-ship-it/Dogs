import React, { useState } from 'react';
import { Sparkles, Heart, CreditCard, Gift, ArrowRight, ShieldCheck } from 'lucide-react';

export const DonationWidget: React.FC = () => {
  const [donateAmount, setDonateAmount] = useState<number>(50);
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('monthly');
  const [customAmount, setCustomAmount] = useState<string>('');
  
  // Card states
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  
  const [isSuccess, setIsSuccess] = useState(false);

  // Dynamic funding impact mapping
  const getImpactMessage = (amount: number) => {
    if (amount <= 25) {
      return {
        title: 'Treats & Snacks',
        desc: `Sends high-quality organic treat bags and chew toys to 2 rescue dogs this month!`
      };
    } else if (amount <= 50) {
      return {
        title: 'Nutritious Puppy Meals',
        desc: 'Provides a complete raw diet and daily nutritional formula for a puppy for exactly 2 weeks!'
      };
    } else if (amount <= 100) {
      return {
        title: 'Veterinary Check & Vaccinations',
        desc: 'Covers standard clinical diagnostics, full vaccination shots, and deworming pills for a newly arrived dog!'
      };
    } else {
      return {
        title: 'Luxury Rehabilitation & Foster Care',
        desc: 'Funds 1 full week of climate-controlled suite boarding, professional training, and agility enrichment for a shy senior guest!'
      };
    }
  };

  const currentImpact = getImpactMessage(donateAmount);

  const handlePresetSelect = (amount: number) => {
    setDonateAmount(amount);
    setCustomAmount('');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    const parsed = parseInt(e.target.value) || 0;
    setDonateAmount(parsed);
  };

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (donateAmount <= 0) {
      alert("Please choose a valid positive donation sum.");
      return;
    }
    // Success mode!
    setIsSuccess(true);
  };

  const resetDonation = () => {
    setIsSuccess(false);
    setCardNumber('');
    setCardName('');
    setCardExpiry('');
    setCardCvv('');
    setDonateAmount(50);
    setFrequency('monthly');
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-6 md:p-10 border border-outline-variant shadow-lg" id="donation-card-widget">
      {isSuccess ? (
        /* SUCCESS RECEIPT / GRATITUDE TICKET */
        <div className="text-center py-6 px-4 space-y-6 max-w-md mx-auto animate-in zoom-in duration-300">
          <div className="relative">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <Heart className="w-10 h-10 fill-current animate-pulse" />
            </div>
            <Sparkles className="absolute top-0 right-1/4 text-primary-container h-6 w-6 animate-spin" />
          </div>

          <div className="space-y-2">
            <h4 className="font-display text-3xl font-extrabold text-on-background">Citizen of Honor</h4>
            <p className="text-on-surface-variant font-sans text-sm md:text-base">
              Dear <strong className="text-on-background">{cardName || 'Generous Friend'}</strong>, your magnificent {frequency === 'monthly' ? 'monthly' : 'one-time'} gift of <strong>${donateAmount}.00</strong> was processed safely!
            </p>
          </div>

          {/* Certificate of honor block */}
          <div className="bg-surface-container rounded-3xl p-5 border-2 border-dashed border-outline-variant text-left font-serif space-y-3 relative">
            <div className="text-center pb-2 border-b border-outline-variant/60">
              <h5 className="font-display font-extrabold text-xs text-primary uppercase tracking-widest">Pawsitive Homes Rescue</h5>
              <span className="text-[10px] font-sans text-on-surface-variant">OFFICIAL RECIPIENT OF HONOR</span>
            </div>
            
            <p className="text-sm text-center leading-relaxed font-sans text-on-surface-variant italic">
              "We hereby acknowledge the above citizen for investing in compassion, warm beds, and healthy treats for innocent tail-wagers waiting for forever homes."
            </p>

            <div className="flex justify-between items-end pt-4 font-sans border-t border-outline-variant/30 text-xs">
              <div>
                <p className="text-[10px] uppercase text-on-surface-variant">Designated use:</p>
                <strong>{currentImpact.title}</strong>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-on-surface-variant block">Date:</span>
                <strong>June 1, 2026</strong>
              </div>
            </div>
          </div>

          <button
            onClick={resetDonation}
            className="w-full py-3 bg-primary hover:bg-primary-container text-white font-bold rounded-full text-xs"
          >
            Donate Again / Change Pledge
          </button>
        </div>
      ) : (
        /* INTERACTIVE INPUT CALCULATOR */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Side */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Frequency Toggle buttons */}
              <div className="flex gap-2 bg-surface-container p-1 rounded-xl w-fit border border-outline-variant">
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  className={`px-4 py-2 rounded-lg font-display text-xs font-bold transition-all ${
                    frequency === 'monthly' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Give Monthly (Save lives daily)
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('once')}
                  className={`px-4 py-2 rounded-lg font-display text-xs font-bold transition-all ${
                    frequency === 'once' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Give Once
                </button>
              </div>

              {/* Presets Grid */}
              <div className="space-y-2">
                <label className="text-xs font-bold font-mono tracking-wider text-on-surface-variant uppercase">Select Amount</label>
                <div className="grid grid-cols-4 gap-2">
                  {[25, 50, 100, 250].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handlePresetSelect(preset)}
                      className={`h-12 rounded-xl font-display text-base font-extrabold transition-all border ${
                        donateAmount === preset && customAmount === ''
                          ? 'bg-primary border-primary text-white scale-105 shadow-md'
                          : 'bg-white border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom input */}
              <div className="space-y-1">
                <label className="text-xs font-bold font-mono tracking-wider text-on-surface-variant uppercase leading-none">Or Custom Gift amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold text-base font-display">$</span>
                  <input
                    type="number"
                    placeholder="Enter Custom Value"
                    value={customAmount}
                    onChange={handleCustomChange}
                    className="w-full h-11 pl-8 bg-surface-container border border-outline rounded-xl font-display text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-on-background"
                  />
                </div>
              </div>

              {/* IMPACT FEEDBACK BOX */}
              <div className="bg-primary-container/10 border border-primary-container/30 p-5 rounded-3xl space-y-2 relative overflow-hidden transition-all duration-300">
                <div className="absolute top-4 right-4 bg-primary-container/20 text-primary p-2 rounded-full">
                  <Gift className="w-5 h-5 fill-current" />
                </div>
                <span className="text-xs font-mono font-bold text-primary-container tracking-wider uppercase block">Your Action Impact</span>
                <strong className="font-display text-lg text-on-background block">{currentImpact.title}</strong>
                <p className="text-on-surface-variant font-sans text-xs sm:text-sm leading-relaxed pr-10">
                  {currentImpact.desc}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-6 justify-center lg:justify-start">
              <span className="text-secondary text-base">🌱</span>
              <span className="text-xs font-sans text-on-surface-variant">Tax-deductible under official 501(c)(3) rules.</span>
            </div>
          </div>

          {/* Payment Card Simulator side */}
          <form onSubmit={handleDonateSubmit} className="lg:col-span-6 bg-surface-container rounded-[2rem] p-5 md:p-6 border border-outline-variant flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-1 text-on-background mb-1">
                <CreditCard className="w-5 h-5 text-secondary" />
                <h4 className="font-display font-bold text-sm">Secure Checkout processing</h4>
              </div>

              {/* Credit Card Graphic Card representation */}
              <div className="bg-[#516447] text-white rounded-2xl p-5 shadow-md flex flex-col justify-between h-40 relative overflow-hidden border border-emerald-800">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="font-display font-bold text-sm tracking-wide">Pawsitive Card</h5>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-emerald-100 opacity-80">Supporter Core</span>
                  </div>
                  <Gift className="w-6 h-6 text-orange-200 fill-current opacity-90" />
                </div>

                <div className="font-mono text-base tracking-[3px] text-emerald-150 py-1">
                  {cardNumber || '•••• •••• •••• ••••'}
                </div>

                <div className="flex justify-between font-sans text-[10px] tracking-wide uppercase">
                  <div>
                    <span className="text-[9px] opacity-70 block mb-0.5">Cardholder</span>
                    <strong>{cardName.toUpperCase() || 'FRIEND OF COMPASSION'}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] opacity-70 block mb-0.5">Expiry</span>
                    <strong>{cardExpiry || 'MM/YY'}</strong>
                  </div>
                </div>
              </div>

              {/* Input details */}
              <div className="grid grid-cols-1 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SARAH CONNOR"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full h-10 bg-white border border-outline-variant rounded-xl px-3 text-xs tracking-wider"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Credit Card Number</label>
                  <input
                    type="text"
                    required
                    maxLength={19}
                    placeholder="e.g. 5234 1120 4452 9831"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full h-10 bg-white border border-outline-variant rounded-xl px-3 text-xs tracking-wider font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Validation Expiry Date</label>
                    <input
                      type="text"
                      required
                      maxLength={5}
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full h-10 bg-white border border-outline-variant rounded-xl px-3 text-xs tracking-wider font-mono text-center"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1 font-mono">CVV (Security Code)</label>
                    <input
                      type="password"
                      required
                      maxLength={3}
                      placeholder="•••"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full h-10 bg-white border border-outline-variant rounded-xl px-3 text-xs tracking-wider font-mono text-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-dashed border-outline-variant">
              <button
                type="submit"
                className="w-full py-3 bg-secondary hover:bg-opacity-90 text-white font-bold rounded-full text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-md"
                id="submit-donation-btn"
              >
                <span>Authorize secure gift of ${donateAmount}.00</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex gap-1.5 justify-center items-center mt-2.5 text-[10px] text-on-surface-variant">
                <ShieldCheck className="w-4 h-4 text-secondary stroke-[2.5]" />
                <span>Encrypted using bank-level AES-256 protocols.</span>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
