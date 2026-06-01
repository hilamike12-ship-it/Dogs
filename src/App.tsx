import React, { useState, useEffect } from 'react';
import { DOGS_DATA } from './data/dogs';
import { Dog, Application, Booking, ContactMessage } from './types';
import { DogCard } from './components/DogCard';
import { DetailsModal } from './components/DetailsModal';
import { QuizSection } from './components/QuizSection';
import { AppTracker } from './components/AppTracker';
import { BookingScheduler } from './components/BookingScheduler';
import { DonationWidget } from './components/DonationWidget';

// Lucide icons
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Menu, 
  X, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Activity, 
  ShieldAlert, 
  ChevronRight, 
  HelpCircle, 
  User, 
  Calendar, 
  Scissors, 
  School, 
  Home as ShelterHome,
  MessageSquare,
  Gift,
  Search
} from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<'Home' | 'Adopt' | 'Services' | 'About' | 'Contact'>('Home');
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);
  const [selectedService, setSelectedService] = useState<'Training' | 'Grooming' | 'Boarding'>('Training');
  
  // Favorites logic persistent in localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('paw_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Submitted Adoption Applications persistent in localStorage
  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('paw_applications');
    if (saved) return JSON.parse(saved);
    // Pre-seed 1 past adoption to make tracker visually high quality initially!
    return [
      {
        id: 'APP-8942',
        dogId: 'luna',
        dogName: 'Luna',
        dogImageUrl: 'https://images.unsplash.com/photo-1612195583950-b8fd34c87093?auto=format&fit=crop&q=80&w=600',
        fullName: 'Melissa Cooper',
        email: 'melissa@outlook.com',
        phone: '+1 (555) 782-9831',
        householdType: 'Condo / Apartment',
        hasPets: false,
        experience: 'Experienced',
        status: 'Adopted',
        dateSubmitted: '2026-05-12',
        additionalInfo: 'Luna has settled into her new retired apartment life beautifully!'
      }
    ];
  });

  // Services Bookings persistent in localStorage
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('paw_bookings');
    if (saved) return JSON.parse(saved);
    // Preseed 1 upcoming grooming booking to show how it lists!
    return [
      {
        id: 'BK-4912',
        serviceType: 'Grooming',
        petName: 'Rex',
        petBreed: 'Golden Retriever',
        ownerName: 'Sarah Connor',
        ownerEmail: 'sarah@outlook.com',
        date: '2026-06-18',
        timeSlot: '01:00 PM',
        status: 'Confirmed',
        totalPrice: 50
      }
    ];
  });

  // Messages submitted through Contact Form
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // States for Sidebar Filter Controls
  const [selectedBreed, setSelectedBreed] = useState<string>('All Breeds');
  const [selectedAgeCategories, setSelectedAgeCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['Small', 'Medium', 'Large', 'Extra Large']);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showFavoritedOnly, setShowFavoritedOnly] = useState<boolean>(false);

  // Mobile Topbar Hamburger Drawer
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Dynamic feedback triggers when action is submitted
  useEffect(() => {
    localStorage.setItem('paw_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('paw_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('paw_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Toast notifier triggers
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Toggle favorite
  const handleToggleFavorite = (dogId: string) => {
    if (favorites.includes(dogId)) {
      setFavorites(favorites.filter(id => id !== dogId));
      showToast('Removed from your favorites list');
    } else {
      setFavorites([...favorites, dogId]);
      showToast('Added to your favorites list!');
    }
  };

  // Submit contact message
  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const fullName = data.get('fullName') as string;
    const email = data.get('email') as string;
    const subject = data.get('subject') as string;
    const message = data.get('message') as string;

    const newMessage: ContactMessage = {
      id: 'MSG-' + Math.floor(1000 + Math.random() * 9000),
      fullName,
      email,
      subject,
      message,
      date: new Date().toLocaleDateString()
    };

    setMessages([newMessage, ...messages]);
    e.currentTarget.reset();
    showToast('Your message has been received! Our coordinators will contact you shortly.');
  };

  // Submit Adoption application
  const handleApplyAdoption = (appData: Omit<Application, 'id' | 'dateSubmitted' | 'status'>) => {
    const newApp: Application = {
      ...appData,
      id: 'APP-' + Math.floor(1000 + Math.random() * 9000),
      status: 'Pending',
      dateSubmitted: new Date().toLocaleDateString()
    };

    setApplications([newApp, ...applications]);
    showToast(`Adoption request filed for ${appData.dogName}!`);
  };

  // Withdraw adoption request
  const handleWithdrawApplication = (appId: string) => {
    if (confirm("Are you sure you want to withdraw this application request?")) {
      setApplications(applications.filter(app => app.id !== appId));
      showToast('Application withdrawn successfully');
    }
  };

  // Add booking slot
  const handleAddBooking = (bookingData: Omit<Booking, 'id' | 'status'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: 'BK-' + Math.floor(1000 + Math.random() * 9000),
      status: 'Confirmed'
    };
    setBookings([newBooking, ...bookings]);
    showToast(`Confirmed slot reserved for ${bookingData.petName}!`);
  };

  // Cancel booking
  const handleCancelBooking = (bookingId: string) => {
    if (confirm("Cancel this booking?")) {
      setBookings(bookings.filter(b => b.id !== bookingId));
      showToast('Booking cancelled');
    }
  };

  // Reset core shelter filters
  const handleResetFilters = () => {
    setSelectedBreed('All Breeds');
    setSelectedAgeCategories([]);
    setSelectedSizes(['Small', 'Medium', 'Large', 'Extra Large']);
    setSelectedGender(null);
    setSearchTerm('');
    setShowFavoritedOnly(false);
    showToast('All gallery filters cleared!');
  };

  // Render correct catalog filter array
  const filteredDogs = DOGS_DATA.filter(dog => {
    // 1. search term
    if (searchTerm) {
      const query = searchTerm.toLowerCase();
      const matchesSearch = dog.name.toLowerCase().includes(query) || 
                            dog.breed.toLowerCase().includes(query) || 
                            dog.description.toLowerCase().includes(query) ||
                            dog.personality.some(p => p.toLowerCase().includes(query));
      if (!matchesSearch) return false;
    }

    // 2. breed
    if (selectedBreed !== 'All Breeds' && dog.breed !== selectedBreed) {
      return false;
    }

    // 3. age category
    if (selectedAgeCategories.length > 0 && !selectedAgeCategories.includes(dog.ageCategory)) {
      return false;
    }

    // 4. size
    if (!selectedSizes.includes(dog.size)) {
      return false;
    }

    // 5. gender
    if (selectedGender && dog.gender !== selectedGender) {
      return false;
    }

    // 6. show favorited only
    if (showFavoritedOnly && !favorites.includes(dog.id)) {
      return false;
    }

    return true;
  });

  // Extract unique breeds lists for filtering select box dropdown
  const uniqueBreeds = Array.from(new Set(DOGS_DATA.map(d => d.breed)));

  return (
    <div className="bg-[#fff8f1] min-h-screen text-[#1f1b13] flex flex-col font-sans selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Dynamic Pop-up Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-secondary-container text-on-secondary-container px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 border border-secondary transition-all animate-in fade-in slide-in-from-bottom-10 max-w-sm">
          <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
          <p className="text-xs sm:text-sm font-sans font-bold leading-tight">{toastMessage}</p>
        </div>
      )}

      {/* TOP COMPLIANT NAVBAR */}
      <header className="w-full top-0 sticky z-50 bg-[#fff8f1]/95 backdrop-blur-md shadow-sm border-b border-surface-container">
        <nav className="flex justify-between items-center h-20 px-6 md:px-12 max-w-[1280px] mx-auto">
          {/* Brand logo details */}
          <div 
            onClick={() => { setActivePage('Home'); setIsMobileMenuOpen(false); }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="material-symbols-outlined text-primary text-[32px] group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>
              pets
            </span>
            <span className="font-display text-2xl font-black text-primary tracking-tight">Pawsitive Homes</span>
          </div>

          {/* Desktop Navigation list menu link */}
          <div className="hidden md:flex items-center gap-8">
            {(['Home', 'Adopt', 'Services', 'About', 'Contact'] as const).map((page) => (
              <button
                key={page}
                onClick={() => setActivePage(page)}
                className={`font-sans text-sm font-extrabold pb-1 transition-all relative ${
                  activePage === page 
                    ? 'text-primary' 
                    : 'text-on-surface-variant hover:text-primary'
                }`}
                id={`nav-${page.toLowerCase()}`}
              >
                {page}
                {activePage === page && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary rounded-full animate-in fade-in zoom-in duration-200" />
                )}
              </button>
            ))}
          </div>

          {/* Nav CTAs action columns */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => { setActivePage('Contact'); setTimeout(() => {
                document.getElementById('donation-card-widget')?.scrollIntoView({ behavior: 'smooth' });
              }, 100); }}
              className="px-5 py-2.5 font-display text-xs font-bold text-secondary border-2 border-secondary rounded-full hover:bg-secondary hover:text-white transition-all active:scale-95"
            >
              Donate
            </button>
            <button 
              onClick={() => setActivePage('Adopt')}
              className="px-5 py-2.5 font-display text-xs font-bold bg-primary text-white rounded-full hover:bg-primary-container transition-all shadow-sm active:scale-95"
            >
              Adopt Now
            </button>
          </div>

          {/* Mobile Hamburguer toggler */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-on-surface bg-surface-container rounded-lg border border-outline-variant hover:bg-surface-container-high transition-all"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Fullscreen Navigation overlay drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#fff8f1] border-b border-surface-container py-6 px-6 space-y-4 animate-in slide-in-from-top-10 duration-200">
            <div className="flex flex-col gap-3">
              {(['Home', 'Adopt', 'Services', 'About', 'Contact'] as const).map((page) => (
                <button
                  key={page}
                  onClick={() => { setActivePage(page); setIsMobileMenuOpen(false); }}
                  className={`text-left py-2 font-display text-base font-bold ${
                    activePage === page ? 'text-primary border-l-4 border-primary pl-3' : 'text-on-surface-variant pl-4'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <div className="flex flex-row gap-3 pt-4 border-t border-surface-container-high">
              <button 
                onClick={() => { setIsMobileMenuOpen(false); setActivePage('Contact'); }}
                className="flex-1 py-3 text-center text-xs font-bold font-display text-secondary border border-secondary rounded-xl"
              >
                Donate
              </button>
              <button 
                onClick={() => { setIsMobileMenuOpen(false); setActivePage('Adopt'); }}
                className="flex-1 py-3 text-center text-xs font-bold font-display bg-primary text-white rounded-xl shadow-sm"
              >
                Adopt Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN VIEW CONTROLLER ROUETER STATES */}
      <main className="flex-grow">
        
        {/* ==================== SCREEN 1: HOME PAGE ==================== */}
        {activePage === 'Home' && (
          <div className="space-y-16 pb-20">
            {/* HERO SEGMENT DESCRIPTION */}
            <section className="relative overflow-hidden pt-8 pb-16 px-6 md:px-12 max-w-[1280px] mx-auto min-h-[75vh] flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6 text-center md:text-left z-10">
                <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1.5 rounded-full font-display text-xs font-bold leading-none">
                  🐾 Warm Wagging Tails Since 2010
                </span>
                
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-on-background leading-tight tracking-tight">
                  Finding Forever Homes, <br/>
                  <span className="text-primary italic font-serif">One Tail at a Time</span>
                </h1>
                
                <p className="font-sans text-base sm:text-lg md:text-xl text-on-surface-variant max-w-lg mx-auto md:mx-0 leading-relaxed">
                  We believe every dog deserves a warm bed and a loving family. Join our companion matched community of pet lovers and discover your new best friend today.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
                  <button 
                    onClick={() => setActivePage('Adopt')}
                    className="bg-primary hover:bg-primary-container text-white px-8 py-4 rounded-2xl font-display text-sm font-extrabold hover:scale-[1.02] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 group"
                  >
                    <span>Meet Our Dogs</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </button>
                  <button 
                    onClick={() => { setActivePage('Contact'); setTimeout(() => {
                      document.getElementById('donation-card-widget')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100); }}
                    className="border-2 border-outline text-on-surface px-8 py-4 rounded-2xl font-display text-sm font-bold hover:bg-surface-container-low active:scale-95 transition-all flex items-center justify-center gap-1"
                  >
                    <span>Inquire Volunteer</span>
                  </button>
                </div>
              </div>

              {/* Graphical Portrait container */}
              <div className="flex-1 relative w-full h-[320px] sm:h-[400px] md:h-[500px]">
                {/* Simulated fluid backgrounds shapes */}
                <div className="absolute inset-0 organic-shape bg-[#d1e6c2]/40 -rotate-12 translate-x-10 scale-95" />
                <div className="absolute inset-0 organic-shape bg-[#ffdbca]/35 rotate-6 -translate-y-5" />
                
                <img 
                  src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600" 
                  alt="Happy Golden Dog and human caretaker" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover organic-shape soft-shadow relative z-10 border border-[#dec0b2]/40"
                />

                {/* Floating Achievement box widget */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-outline-variant z-20 flex items-center gap-3.5 animate-bounce">
                  <div className="bg-secondary-container p-2.5 rounded-full text-secondary">
                    <Heart className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-on-background leading-none">500+ Dogs</p>
                    <p className="font-sans text-[11px] text-on-surface-variant">Rehomed this calendar year</p>
                  </div>
                </div>
              </div>
            </section>

            {/* OUR MISSION BENTO GRAPHICS */}
            <section className="bg-surface-container-low py-16 border-y border-surface-container-high">
              <div className="max-w-[1280px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Left Column: Beautiful Bento photo arrangement */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <img 
                        className="w-full h-44 object-cover rounded-[1.8rem] shadow-sm border border-outline-variant" 
                        src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=400" 
                        alt="Cradling Puppy Paw"
                        referrerPolicy="no-referrer"
                      />
                      <div className="bg-primary p-6 rounded-[1.8rem] text-white space-y-1 shadow-sm">
                        <h3 className="font-display text-3xl font-black">100%</h3>
                        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-primary-fixed opacity-90">No-Kill commitment to all rescues</p>
                      </div>
                    </div>
                    
                    <div className="pt-8 space-y-4">
                      <div className="bg-secondary p-6 rounded-[1.8rem] text-white space-y-2 shadow-sm">
                        <span className="material-symbols-outlined text-[36px] block">medical_services</span>
                        <h4 className="font-display text-lg font-bold leading-tight">Full Medical Screening</h4>
                        <p className="font-sans text-xs text-white/80">Every rescue dog receives expert vetting checkups.</p>
                      </div>
                      <img 
                        className="w-full h-56 object-cover rounded-[1.8rem] shadow-sm border border-outline-variant" 
                        src="https://images.unsplash.com/photo-1537151608828-ea2b117b6281?auto=format&fit=crop&q=80&w=400" 
                        alt="Happy scarf puppy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Right Column: Mission and checkmarks summary */}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold tracking-widest text-primary uppercase block">Our Compassion Statement</span>
                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-on-background">Bridge the gap between vulnerable dogs and loving families.</h2>
                    </div>

                    <p className="font-sans text-on-surface-variant text-sm sm:text-base leading-relaxed">
                      At Pawsitive Homes, we do not just find dogs a temporary place to shelter; we locate a home where they belong. We operate on a customized diagnostic compatibility framework, pairing lifestyle routines with the natural personality facets of our canine residents.
                    </p>

                    <ul className="space-y-4 pt-2">
                      <li className="flex items-start gap-4">
                        <div className="p-1 bg-secondary-container text-on-secondary-container rounded-full mt-1">
                          <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                        </div>
                        <div>
                          <strong className="block text-on-background font-display text-base">Behavioral Evaluation</strong>
                          <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Certified trainers run sensory assessments to help dogs transition into family spaces.</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="p-1 bg-secondary-container text-on-secondary-container rounded-full mt-1">
                          <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                        </div>
                        <div>
                          <strong className="block text-on-background font-display text-base">Family Matching Matchmaker</strong>
                          <p className="text-xs sm:text-sm text-on-surface-variant font-sans">Our coordinators host sandbox matches, testing kids and pet compatibilities.</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                </div>
              </div>
            </section>

            {/* INTERACTIVE DOG MATCHMAKER QUIZ TOOL */}
            <section className="max-w-[1280px] mx-auto px-6 md:px-12 py-4">
              <div className="max-w-3xl mx-auto text-center mb-8 space-y-2">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold font-mono uppercase">
                  ⚡ Smart Companion Quiz ⚡
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-black text-on-background">Find Your Perfect Paw Match</h2>
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto">
                  Take our 4-step quick interactive questionnaire to calculate the absolute best suitable adoptable companion for your habits!
                </p>
              </div>

              <div className="max-w-3xl mx-auto">
                <QuizSection 
                  onSelectDog={(dog) => {
                    setSelectedDog(dog);
                  }} 
                />
              </div>
            </section>

            {/* SUCCESS STORIES SLIDER CARDS */}
            <section className="max-w-[1280px] mx-auto px-6 md:px-12 py-4">
              <div className="text-center mb-10">
                <span className="text-xs font-mono font-bold tracking-widest text-[#516447] uppercase block mb-1">Heartfelt Connections</span>
                <h2 className="font-display text-3xl font-extrabold text-on-background">Grateful Forever Families</h2>
                <div className="w-20 h-1 bg-primary-container mx-auto rounded-full mt-3" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-3xl p-6 border border-outline-variant shadow-sm text-center relative flex flex-col justify-between">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-md">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120" alt="Sarah" />
                  </div>
                  <div className="pt-8 space-y-3">
                    <p className="text-sm font-sans italic text-on-surface-variant leading-relaxed">
                      "Cooper has completely revitalized our home. Getting him matched was transparent, and the clinic support made our transition to dog parents so secure!"
                    </p>
                    <p className="font-display font-bold text-xs uppercase text-primary">Sarah & Cooper (Adopted 2025)</p>
                  </div>
                  <span className="text-4xl text-primary-container/30 font-serif absolute bottom-2 right-4">”</span>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-outline-variant shadow-sm text-center relative flex flex-col justify-between">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-md">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" alt="David" />
                  </div>
                  <div className="pt-8 space-y-3">
                    <p className="text-sm font-sans italic text-on-surface-variant leading-relaxed">
                      "We took the matchmaker quiz and got paired with Luna! For a senior lady, she is filled with cozy affection and suits apartment living beautifully."
                    </p>
                    <p className="font-display font-bold text-xs uppercase text-primary">David & Luna (Adopted 2026)</p>
                  </div>
                  <span className="text-4xl text-primary-container/30 font-serif absolute bottom-2 right-4">”</span>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-outline-variant shadow-sm text-center relative flex flex-col justify-between">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-md">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120" alt="Jane" />
                  </div>
                  <div className="pt-8 space-y-3">
                    <p className="text-sm font-sans italic text-on-surface-variant leading-relaxed">
                      "Buster knows exactly what to do and protects our cottage with so much intelligence! Truly thankful to the counseling team at Pawsitive Homes."
                    </p>
                    <p className="font-display font-bold text-xs uppercase text-primary">Jane & Buster (Adopted 2024)</p>
                  </div>
                  <span className="text-4xl text-primary-container/30 font-serif absolute bottom-2 right-4">”</span>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== SCREEN 2: ADOPT GALLERY ==================== */}
        {activePage === 'Adopt' && (
          <div className="space-y-12 pb-20">
            {/* HERO BANNER FEATURED COMPANION: COOPER */}
            <section className="max-w-[1280px] mx-auto px-6 md:px-12 pt-8">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-surface-container-high min-h-[360px] md:h-[480px] flex flex-col md:flex-row shadow-sm border border-outline-variant">
                <div className="w-full md:w-1/2 h-60 md:h-full relative">
                  <img 
                    alt="Cooper golden retriever" 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 bg-primary-container text-white px-4 py-1.5 rounded-full font-display text-xs font-bold shadow-lg flex items-center gap-1.5 animate-pulse">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Dog of the Week</span>
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center gap-4">
                  <span className="text-xs font-mono font-bold text-[#516447] tracking-wider uppercase">EXCLUSIVE RESCUE HEADLINER</span>
                  <h2 className="font-display text-4xl sm:text-5xl font-black text-primary leading-tight">Meet Cooper</h2>
                  <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    Cooper is a soulful 3-year-old Golden Retriever who loves morning walks, fetch, and warm cuddles. He's been waiting for his forever home and is ready to bring complete joy to a caring family.
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold">🌟 Active</span>
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold">🧒 Kids friendly</span>
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold">🎓 Trained</span>
                  </div>
                  
                  <div className="pt-4">
                    <button 
                      onClick={() => {
                        const cooperDog = DOGS_DATA.find(d => d.id === 'cooper') || DOGS_DATA[0];
                        setSelectedDog(cooperDog);
                      }}
                      className="px-8 py-3.5 bg-primary text-white font-display text-xs font-extrabold rounded-full hover:shadow-md active:scale-95 transition-all text-center"
                    >
                      Apply To Adopt Cooper Today
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* LIVE SEARCHABLE FILTERABLE GALLERY CONTAINER */}
            <section className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
              
              {/* SIDEBAR FILTER CONTROLS */}
              <aside className="bg-surface-container-low p-6 rounded-[2rem] border border-outline-variant space-y-6 sticky top-24 z-20">
                <div className="flex items-center justify-between border-b border-surface-container-high pb-4">
                  <h3 className="font-display text-xl font-black text-on-surface">Gallery Filters</h3>
                  <button 
                    onClick={handleResetFilters}
                    className="text-xs font-bold font-mono text-primary hover:underline underline-offset-4"
                  >
                    Clear All
                  </button>
                </div>

                {/* Search Bar inside Sidebar */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold font-mono tracking-wider text-on-surface-variant uppercase">Breed Name</label>
                  <select 
                    value={selectedBreed}
                    onChange={(e) => setSelectedBreed(e.target.value)}
                    className="w-full bg-white border border-outline-variant rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-background"
                  >
                    <option value="All Breeds">All Breeds</option>
                    {uniqueBreeds.map((breed, idx) => (
                      <option key={idx} value={breed}>{breed}</option>
                    ))}
                  </select>
                </div>

                {/* Age category select chips */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold font-mono tracking-wider text-on-surface-variant uppercase">Age Range Status</label>
                  <div className="flex flex-wrap gap-1.5">
                    {(['Puppy', 'Young', 'Adult', 'Senior'] as const).map(cat => {
                      const isSelected = selectedAgeCategories.includes(cat);
                      return (
                        <button
                          key={cat}
                          onClick={() => {
                            if (isSelected) {
                              setSelectedAgeCategories(selectedAgeCategories.filter(c => c !== cat));
                            } else {
                              setSelectedAgeCategories([...selectedAgeCategories, cat]);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                            isSelected 
                              ? 'bg-primary border-primary text-white' 
                              : 'bg-white border-outline-variant text-on-surface-variant hover:bg-surface-container'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Checkboxes */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold font-mono tracking-wider text-on-surface-variant uppercase">Pet Size</label>
                  <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                    {(['Small', 'Medium', 'Large', 'Extra Large'] as const).map(sz => {
                      const isSelected = selectedSizes.includes(sz);
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setSelectedSizes(selectedSizes.filter(s => s !== sz));
                            } else {
                              setSelectedSizes([...selectedSizes, sz]);
                            }
                          }}
                          className={`h-10 rounded-lg text-xs font-bold text-left px-3 border flex items-center gap-1.5 transition-all ${
                            isSelected 
                              ? 'bg-[#d1e6c2] border-secondary text-[#3a4c31]' 
                              : 'bg-white border-outline-variant text-on-surface-variant hover:bg-surface-container-high'
                          }`}
                        >
                          <span className={`w-2.5 h-2.5 rounded-sm flex items-center justify-center border ${isSelected ? 'bg-secondary border-secondary' : 'border-outline-variant'}`}>
                            {isSelected && <span className="text-white text-[8px] font-black">✓</span>}
                          </span>
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Gender select buttons */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold font-mono tracking-wider text-on-surface-variant uppercase">Gender</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedGender(selectedGender === 'Male' ? null : 'Male')}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                        selectedGender === 'Male' 
                          ? 'bg-[#d4e9c4] border-[#516447] text-on-secondary-fixed' 
                          : 'bg-white border-outline-variant text-on-surface-variant'
                      }`}
                    >
                      Male
                    </button>
                    <button
                      onClick={() => setSelectedGender(selectedGender === 'Female' ? null : 'Female')}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                        selectedGender === 'Female' 
                          ? 'bg-[#d4e9c4] border-[#516447] text-on-secondary-fixed' 
                          : 'bg-white border-outline-variant text-on-surface-variant'
                      }`}
                    >
                      Female
                    </button>
                  </div>
                </div>

                {/* Favorites query check */}
                <div className="pt-4 border-t border-surface-container-high space-y-2">
                  <button
                    onClick={() => setShowFavoritedOnly(!showFavoritedOnly)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-center border flex items-center justify-center gap-2 transition-all ${
                      showFavoritedOnly 
                        ? 'bg-red-500 border-red-500 text-white shadow-sm' 
                        : 'bg-white border-outline-variant text-red-500 hover:bg-red-50'
                    }`}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                    <span>{showFavoritedOnly ? "Showing Favorites Only" : "Filter Favorites List"}</span>
                  </button>
                </div>
              </aside>

              {/* MAIN FLOW GRID CONTAINER */}
              <div className="space-y-6">
                
                {/* Search query row */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    <Search className="w-5 h-5" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search adoptable dogs by name, traits or companion breed..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full h-12 pl-12 pr-6 bg-white border border-outline rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-primary shadow-inner text-on-background"
                  />
                  {searchTerm && (
                    <button 
                      onClick={() => setSearchTerm('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-on-surface-variant hover:text-primary font-bold font-mono"
                    >
                      CLEAR
                    </button>
                  )}
                </div>

                {/* Grid holding dogs matching */}
                {filteredDogs.length === 0 ? (
                  <div className="bg-white rounded-[2rem] p-12 text-center border border-outline-variant space-y-3">
                    <p className="text-lg font-display font-bold text-on-surface">No dogs match current filters</p>
                    <p className="text-sm text-on-surface-variant font-sans max-w-sm mx-auto">Try typing a different name, selecting more sizes, or purging active filters checklist.</p>
                    <button 
                      onClick={handleResetFilters}
                      className="px-6 py-2 bg-primary text-white text-xs font-bold rounded-full transition-all"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
                    {filteredDogs.map((dog) => (
                      <DogCard 
                        key={dog.id} 
                        dog={dog} 
                        onOpenDetails={(d) => setSelectedDog(d)}
                        isFavorited={favorites.includes(dog.id)}
                        onToggleFavorite={handleToggleFavorite}
                      />
                    ))}
                  </div>
                )}

                {/* REAL-TIME APPLICATIONS DASHBOARD QUEUE */}
                <div className="pt-12 border-t border-surface-container h-full">
                  <AppTracker 
                    applications={applications} 
                    onWithdrawApplication={handleWithdrawApplication} 
                  />
                </div>
              </div>

            </section>
          </div>
        )}

        {/* ==================== SCREEN 3: SPECIALIZED SERVICES ==================== */}
        {activePage === 'Services' && (
          <div className="space-y-16 pb-20">
            {/* HERO BANNER */}
            <section className="relative overflow-hidden bg-surface-container-low py-16 md:py-24">
              <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="z-10 space-y-6">
                  <span className="inline-block px-4 py-1 rounded-full bg-[#d1e6c2] text-[#3a4c31] font-display text-xs font-bold">
                    🛡️ Certified Professional Shelter Care
                  </span>
                  <h1 className="font-display text-4xl sm:text-5xl md:text-5xl font-black text-on-background leading-tight">
                    Professional, Cozy Support For Your Companion.
                  </h1>
                  <p className="font-sans text-sm sm:text-base md:text-lg text-on-surface-variant max-w-lg leading-relaxed">
                    Our center provides a high-end nursing ecosystem where every domestic guest is supported with strict nutrition, positive reinforcement training, and peaceful grooming.
                  </p>
                  
                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={() => {
                        document.getElementById('booking-widgets')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-primary hover:bg-primary-container text-white px-8 h-12 rounded-full font-display text-sm font-bold shadow-sm transition-all flex items-center justify-center active:scale-95"
                    >
                      Schedule Booking Appointment
                    </button>
                    <button 
                      onClick={() => showToast('Our detailed process guide is being generated. Ask our team for brochures!')}
                      className="border-2 border-secondary text-secondary px-8 h-12 rounded-full font-display text-sm font-bold hover:bg-secondary hover:text-white transition-all flex items-center justify-center active:scale-95"
                    >
                      Our Medical Standards
                    </button>
                  </div>
                </div>

                {/* Right Hero Image */}
                <div className="relative h-[300px] sm:h-[400px] lg:h-[460px]">
                  <img 
                    alt="Happy retriever dog sitting patiently" 
                    className="w-full h-full object-cover rounded-[2rem] shadow-md border border-[#dec0b2]/40" 
                    src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=600"
                    referrerPolicy="no-referrer"
                  />
                  {/* Glowing Floating indicator */}
                  <div className="absolute -bottom-6 -left-6 bg-surface-container-highest p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-outline-variant">
                    <div className="bg-primary-container p-2.5 rounded-full text-white flex items-center justify-center">
                      <Heart className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-on-surface leading-none">5,000+</p>
                      <p className="font-sans text-[10px] text-on-surface-variant font-medium">Safe Grooming Sessions Financed</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SERVICES bento grid list */}
            <section className="max-w-[1280px] mx-auto px-6 md:px-12">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl font-black text-on-background leading-normal">Our Dedicated Specialized Care</h2>
                <div className="w-20 h-1 bg-primary-container mx-auto rounded-full mt-3" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* 1. Training */}
                <div className="bg-white rounded-3xl p-6 border border-outline-variant shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                      <School className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-primary font-bold block">Certified Coaching</span>
                    <h3 className="font-display text-2xl font-bold text-on-background">Behavioral Excellence</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant font-sans leading-relaxed">
                       certified behavioral coaches apply safe, positive routines to overcome anxiety, fear-guarding and pull habits. Flat session rate is $65.
                    </p>
                  </div>
                  <div className="pt-6 border-t border-surface-container mt-6">
                    <button 
                      onClick={() => {
                        setSelectedService('Training');
                        document.getElementById('booking-widgets')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-primary font-display text-xs font-bold leading-none hover:translate-x-1.5 transition-transform flex items-center gap-1"
                    >
                      <span>Reserve custom training slot</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 2. Spa & Grooming */}
                <div className="bg-white rounded-3xl p-6 border border-outline-variant shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                      <Scissors className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-primary font-bold block">Luxe Spa Care</span>
                    <h3 className="font-display text-2xl font-bold text-on-background">The Full Spa Treatment</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant font-sans leading-relaxed">
                      Safe claw trimming, therapeutic organic shampoo treatment bath, and hypoallergenic dynamic hair sculpting in premium grooming tables. Base rate of $50.
                    </p>
                  </div>
                  <div className="pt-6 border-t border-surface-container mt-6">
                    <button 
                      onClick={() => {
                        setSelectedService('Grooming');
                        document.getElementById('booking-widgets')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-primary font-display text-xs font-bold leading-none hover:translate-x-1.5 transition-transform flex items-center gap-1"
                    >
                      <span>Reserve spa / bath appointments</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 3. Luxury Boarding */}
                <div className="bg-white rounded-3xl p-6 border border-outline-variant shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                      <ShelterHome className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-primary font-bold block">5-Star Suites</span>
                    <h3 className="font-display text-2xl font-bold text-on-background">Luxury Shelter Boarding</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant font-sans leading-relaxed">
                      Our climate-controlled private dog rooms offer complete safety, 24/7 camera streaming, medical support, and organic treats. Flat rate of $40 per night.
                    </p>
                  </div>
                  <div className="pt-6 border-t border-surface-container mt-6">
                    <button 
                      onClick={() => {
                        setSelectedService('Boarding');
                        document.getElementById('booking-widgets')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-primary font-display text-xs font-bold leading-none hover:translate-x-1.5 transition-transform flex items-center gap-1"
                    >
                      <span>Book boarding reservations</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* LIVE BOOKINGS SCHEDULER */}
            <section className="max-w-[1280px] mx-auto px-6 md:px-12 py-4">
              <BookingScheduler 
                bookings={bookings} 
                onAddBooking={handleAddBooking} 
                onCancelBooking={handleCancelBooking} 
                selectedService={selectedService}
                onServiceChange={setSelectedService}
              />
            </section>
          </div>
        )}

        {/* ==================== SCREEN 4: ABOUT PAGE ==================== */}
        {activePage === 'About' && (
          <div className="space-y-16 pb-20 max-w-[1280px] mx-auto px-6 md:px-12 pt-8">
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-display text-xs font-bold">
                  🏠 Modern Safe Haven Facilities
                </span>
                <h1 className="font-display text-4xl sm:text-5xl font-black text-on-background">
                  Compassion Built Into Every Structural Brick.
                </h1>
                <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Pawsitive Homes shelter facilities aren't built like typical barren kennels. We designed our physical refuge layout to prioritize psychological comfort, ambient natural lighting, and extensive open grass zones to guarantee optimal physical and cardiac health.
                </p>
                <div className="p-5 bg-white rounded-3xl border border-outline-variant space-y-3">
                  <h4 className="font-display text-base font-bold text-on-background">Vetting Standards & Vibe</h4>
                  <p className="text-xs sm:text-sm text-on-surface-variant font-sans">
                    With 3 full-time clinical veterinarians in our clinic, every dog undergoes diagnostics, parasite checks, cardiac evaluation, and complete standard vaccinations before we invite matches.
                  </p>
                </div>
              </div>

              {/* Facilities Illustration */}
              <div className="grid grid-cols-2 gap-4">
                <img 
                  className="w-full h-80 object-cover rounded-[2rem] border border-outline-variant" 
                  src="https://images.unsplash.com/photo-1477884213960-b131f719b489?auto=format&fit=crop&q=80&w=400" 
                  alt="Dog playing outdoors"
                  referrerPolicy="no-referrer"
                />
                <img 
                  className="w-full h-80 object-cover rounded-[2rem] border border-outline-variant mt-8" 
                  src="https://images.unsplash.com/photo-1444212477490-ca407925329e?auto=format&fit=crop&q=80&w=400" 
                  alt="Dogs resting outdoors"
                  referrerPolicy="no-referrer"
                />
              </div>
            </section>

            {/* TIMELINE ARCHITECTURE CHART */}
            <section className="bg-white rounded-[2.5rem] p-6 md:p-10 border border-outline-variant space-y-8 shadow-sm">
              <div className="text-center space-y-2">
                <h3 className="font-display text-3xl font-extrabold text-on-background">Our Legacy Timeline</h3>
                <p className="text-on-surface-variant font-sans text-xs sm:text-sm">How we evolved from a tiny rescue tent into a world-class adoption sanctuary.</p>
              </div>

              <div className="space-y-6 relative border-l-2 border-outline-variant pl-6 max-w-xl mx-auto py-4">
                <div className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-primary" />
                  <span className="font-display text-sm font-bold text-primary">2010 • The Genesis</span>
                  <p className="text-xs sm:text-sm font-sans text-on-surface-variant mt-1">Founder Janet Cooper converts her cottage garage space into a recovery ward for lost strays during flash floods.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-primary" />
                  <span className="font-display text-sm font-bold text-primary">2015 • State Recognition</span>
                  <p className="text-xs sm:text-sm font-sans text-on-surface-variant mt-1">Acquired our current 5-acre property with structured modular play kennels and clinical surgery wings.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-primary" />
                  <span className="font-display text-sm font-bold text-primary">2022 • The "Pawsitive" Upgrade</span>
                  <p className="text-xs sm:text-sm font-sans text-on-surface-variant mt-1">Launched the professional Spa Grooming & Behavioral Training academy, offering complete diagnostic suite service facilities.</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== SCREEN 5: CONTACT PAGE / INVEST IN ADOPTIONS ==================== */}
        {activePage === 'Contact' && (
          <div className="space-y-16 pb-20">
            {/* HERO BAR BANNER */}
            <section className="relative h-[48vh] min-h-[360px] flex items-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=1200" 
                  alt="Puppies sitting outdoors in soft sunlit scene"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1f1b13]/85 to-transparent" />
              </div>
              <div className="relative z-10 px-6 md:px-12 max-w-[1280px] mx-auto w-full">
                <div className="max-w-2xl text-[#fff8f1] space-y-4">
                  <span className="inline-block px-3 py-1 bg-primary text-white rounded-full text-xs font-bold font-mono tracking-wider uppercase">SUPPORT OUR PACK</span>
                  <h1 className="font-display text-4xl sm:text-5xl font-black mb-2 leading-tight tracking-tight">Caring For Rescues.</h1>
                  <p className="font-sans text-sm sm:text-base text-white/80 max-w-lg">Whether you are looking to adopt, volunteer clinical time, or coordinate organic treats fundraising, every action creates stable safety rings for shelter dogs.</p>
                </div>
              </div>
            </section>

            {/* BENTO GRID HOLDS CONTACT SHEET & VOLUNTEER/DONATIONS SUBSECTION */}
            <section className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* CONTACT FORM SHEET */}
              <div className="lg:col-span-12 bg-surface-container-low p-6 md:p-10 rounded-[2.5rem] border border-outline-variant shadow-sm space-y-6">
                <div className="space-y-1.5 mb-2">
                  <h2 className="font-display text-3xl font-black text-primary">Get in Touch</h2>
                  <p className="text-on-surface-variant font-sans text-xs sm:text-sm">Have an adoption query or want to arrange a kennel tour? Lodge your message safely.</p>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Full Name</label>
                      <input 
                        type="text"
                        name="fullName"
                        required
                        placeholder="Your name"
                        className="w-full h-11 bg-white border border-outline rounded-xl px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-background"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Email Address</label>
                      <input 
                        type="email"
                        name="email"
                        required
                        placeholder="email@example.com"
                        className="w-full h-11 bg-white border border-outline rounded-xl px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Subject</label>
                    <select 
                      name="subject"
                      className="w-full h-11 bg-white border border-outline rounded-xl px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-background"
                    >
                      <option>General Inquiry</option>
                      <option>Adoption Question</option>
                      <option>Volunteering Information</option>
                      <option>Press &amp; Media</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Your Message</label>
                    <textarea 
                      name="message"
                      rows={4}
                      required
                      placeholder="How can we help you or your furry companion today?"
                      className="w-full p-4 bg-white border border-outline rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-background font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-8 h-12 bg-primary text-white font-display text-sm font-extrabold rounded-full shadow-md active:scale-95 transition-all w-full sm:w-auto"
                  >
                    Send Secure Coordinates Message
                  </button>
                </form>

                {/* Submissions Inbox Logs */}
                {messages.length > 0 && (
                  <div className="pt-6 border-t border-surface-container-high space-y-3">
                    <div className="flex items-center gap-1.5 text-on-background">
                      <MessageSquare className="w-5 h-5 text-secondary" />
                      <strong className="font-display text-base">Your Submitted Inquiries ({messages.length})</strong>
                    </div>
                    <div className="space-y-2.5">
                      {messages.map((m) => (
                        <div 
                          key={m.id}
                          className="bg-white p-4 rounded-2xl border border-[#dec0b2] text-xs sm:text-sm font-sans space-y-1 animate-in slide-in-from-top-4 duration-300 shadow-sm"
                        >
                          <div className="flex justify-between items-center text-on-surface-variant">
                            <strong>{m.fullName} • <span className="text-[11px] font-mono font-normal">[{m.email}]</span></strong>
                            <span className="font-mono text-[10px] bg-surface-container px-2 py-0.5 rounded-md border border-outline-variant">{m.date}</span>
                          </div>
                          <p className="text-on-background font-semibold">{m.subject}</p>
                          <p className="text-on-surface-variant font-normal leading-relaxed italic">"{m.message}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* DYNAMIC SECURE DONATIONS CALCULATOR WIDGET AREA */}
              <div className="lg:col-span-12 pt-8">
                <DonationWidget />
              </div>

            </section>
          </div>
        )}

      </main>

      {/* FOOTER SITE MAP */}
      <footer className="bg-surface-container !bg-[#eae1d3] border-t border-[#dec0b2] py-12">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>pets</span>
              <strong className="font-display text-lg font-black tracking-tight">Pawsitive Homes</strong>
            </div>
            <p className="text-xs font-sans text-on-surface-variant leading-relaxed">
              We bridge the gap between shelter adoptions and forever home matches using structured behavioral evaluations and loving companions matching charts.
            </p>
          </div>

          <div className="space-y-2 font-sans">
            <h5 className="font-display font-medium text-xs uppercase tracking-wider text-primary">Shelter Navigation</h5>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li><button onClick={() => { setActivePage('Home'); window.scrollTo(0, 0); }} className="hover:text-primary transition-colors">Home Welcome</button></li>
              <li><button onClick={() => { setActivePage('Adopt'); window.scrollTo(0, 0); }} className="hover:text-primary transition-colors">Adoption Catalog</button></li>
              <li><button onClick={() => { setActivePage('Services'); window.scrollTo(0, 0); }} className="hover:text-primary transition-colors">Services &amp; Training</button></li>
              <li><button onClick={() => { setActivePage('About'); window.scrollTo(0, 0); }} className="hover:text-primary transition-colors">Safety Timeline</button></li>
            </ul>
          </div>

          <div className="space-y-2 font-sans">
            <h5 className="font-display font-medium text-xs uppercase tracking-wider text-primary">Vetting Clinic Hours</h5>
            <ul className="space-y-1 text-xs text-on-surface-variant pr-2">
              <li className="flex justify-between"><span>Mon - Fri:</span> <strong>08:00 AM - 06:00 PM</strong></li>
              <li className="flex justify-between"><span>Saturday:</span> <strong>09:00 AM - 05:00 PM</strong></li>
              <li className="flex justify-between"><span>Sunday:</span> <strong className="text-primary font-bold">Closed</strong></li>
            </ul>
          </div>

          <div className="space-y-2 font-sans">
            <h5 className="font-display font-medium text-xs uppercase tracking-wider text-primary">Contact Coordinates</h5>
            <ul className="space-y-2 text-xs text-on-surface-variant">
              <li className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-secondary flex-shrink-0" />
                <span>540 Rescue Ranch Hwy, Suite 10, GA</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                <span>+1 (770) 555-1210</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
                <span className="hover:underline">coordinators@pawsitivehomes.org</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-[1280px] mx-auto px-6 md:px-12 mt-8 pt-8 border-t border-surface-container-highest flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-on-surface-variant font-mono">
          <span>© 2026 Pawsitive Homes (Canine Connection Framework). All Rights Reserved.</span>
          <span>Designed with Joy &amp; Compassion. No-Kill NGO.</span>
        </div>
      </footer>

      {/* DOG DETAILS EXPANSIVE MODAL TRIGGER */}
      {selectedDog && (
        <DetailsModal 
          dog={selectedDog} 
          onClose={() => setSelectedDog(null)}
          onApplyForAdoption={handleApplyAdoption}
        />
      )}
    </div>
  );
}
