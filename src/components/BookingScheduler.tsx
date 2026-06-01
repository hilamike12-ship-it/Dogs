import React, { useState } from 'react';
import { Booking } from '../types';
import { Calendar, Clock, Sparkles, DollarSign, CheckCircle, Scissors, School, Home as ShelterHome, ListTodo, PlusCircle, Trash } from 'lucide-react';

interface BookingSchedulerProps {
  bookings: Booking[];
  onAddBooking: (booking: Omit<Booking, 'id' | 'status'>) => void;
  onCancelBooking: (bookingId: string) => void;
  selectedService?: 'Training' | 'Grooming' | 'Boarding';
  onServiceChange?: (service: 'Training' | 'Grooming' | 'Boarding') => void;
}

export const BookingScheduler: React.FC<BookingSchedulerProps> = ({
  bookings,
  onAddBooking,
  onCancelBooking,
  selectedService,
  onServiceChange,
}) => {
  const [internalActiveTab, setInternalActiveTab] = useState<'Training' | 'Grooming' | 'Boarding'>('Training');
  const activeTab = selectedService || internalActiveTab;
  const setActiveTab = onServiceChange || setInternalActiveTab;
  const [petName, setPetName] = useState('');
  const [petBreed, setPetBreed] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [date, setDate] = useState('2026-06-15');
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [numberOfDays, setNumberOfDays] = useState(1);
  const [notes, setNotes] = useState('');
  
  const [lastSubmittedBooking, setLastSubmittedBooking] = useState<Booking | null>(null);
  const [isSuccessMode, setIsSuccessMode] = useState(false);

  // Prices configs
  const basePrices = {
    Training: 65, // per session
    Grooming: 50, // per spa session
    Boarding: 40, // per night
  };

  const calculatedPrice = activeTab === 'Boarding' 
    ? basePrices.Boarding * numberOfDays 
    : basePrices[activeTab];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petName || !ownerName || !ownerEmail) {
      alert("Please fill in all requested fields");
      return;
    }

    const bookingData: Omit<Booking, 'id' | 'status'> = {
      serviceType: activeTab,
      petName,
      petBreed,
      ownerName,
      ownerEmail,
      date,
      timeSlot,
      numberOfDays: activeTab === 'Boarding' ? numberOfDays : undefined,
      notes,
      totalPrice: calculatedPrice
    };

    // Trigger parent log
    onAddBooking(bookingData);

    // Display localized receipt
    setLastSubmittedBooking({
      id: 'BK-' + Math.floor(1000 + Math.random() * 9000),
      serviceType: activeTab,
      petName,
      petBreed,
      ownerName,
      ownerEmail,
      date,
      timeSlot,
      numberOfDays: activeTab === 'Boarding' ? numberOfDays : undefined,
      notes,
      totalPrice: calculatedPrice,
      status: 'Confirmed'
    });

    setIsSuccessMode(true);
    
    // reset form fields
    setPetName('');
    setPetBreed('');
    setNotes('');
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-outline-variant p-6 md:p-10 shadow-lg" id="booking-widgets">
      <div className="text-center mb-8">
        <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-mono text-xs font-bold uppercase tracking-wider mb-2">
          Pawsitive Reserve 24/7
        </span>
        <h3 className="font-display text-3xl font-extrabold text-on-background">Secure Pet Service Scheduling</h3>
        <p className="text-on-surface-variant font-sans text-sm max-w-md mx-auto mt-1">
          Pick your luxurious service, select details, and get real-time price calculators with instant ticketing.
        </p>
      </div>

      {isSuccessMode && lastSubmittedBooking ? (
        /* Dynamic Receipt Ticket */
        <div className="max-w-md mx-auto bg-surface-container rounded-[2rem] p-6 border-2 border-dashed border-outline-variant relative overflow-hidden animate-in zoom-in duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center -translate-y-2 translate-x-2">
            <Sparkles className="w-6 h-6" />
          </div>

          <div className="text-center pb-4 mb-4 border-b-2 border-dashed border-outline-variant">
            <CheckCircle className="w-12 h-12 text-secondary mx-auto mb-2" />
            <h4 className="font-display text-xl font-bold text-on-background">Reservation Ticket Ready</h4>
            <span className="text-xs font-mono text-on-surface-variant">CODE: {lastSubmittedBooking.id} • Status: Confirmed</span>
          </div>

          <div className="space-y-3.5 text-sm font-sans text-on-surface-variant">
            <div className="flex justify-between">
              <span>Selected Treatment:</span>
              <strong className="text-on-background font-display">{lastSubmittedBooking.serviceType}</strong>
            </div>
            <div className="flex justify-between">
              <span>Patient Guest:</span>
              <strong className="text-on-background">{lastSubmittedBooking.petName} ({lastSubmittedBooking.petBreed || 'Mixed'})</strong>
            </div>
            <div className="flex justify-between">
              <span>Owner Name:</span>
              <strong className="text-on-background">{lastSubmittedBooking.ownerName}</strong>
            </div>
            <div className="flex justify-between">
              <span>Date & Time slot:</span>
              <strong className="text-on-background">{lastSubmittedBooking.date} at {lastSubmittedBooking.timeSlot}</strong>
            </div>
            {lastSubmittedBooking.serviceType === 'Boarding' && (
              <div className="flex justify-between">
                <span>Stay Duration:</span>
                <strong className="text-on-background">{lastSubmittedBooking.numberOfDays} night(s)</strong>
              </div>
            )}
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-outline-variant mt-2">
              <span className="text-on-background font-bold">Paid Total sum:</span>
              <span className="text-primary font-display text-lg font-extrabold">${lastSubmittedBooking.totalPrice}.00</span>
            </div>
          </div>

          {/* Dummy Barcode decoration */}
          <div className="mt-6 text-center space-y-1 bg-white p-3 rounded-lg border border-outline-variant opacity-80">
            <div className="h-8 bg-[repeating-linear-gradient(90deg,black,black_2px,transparent_2px,transparent_6px,black_6px,black_10px)] w-full" />
            <span className="text-[10px] font-mono text-on-surface-variant tracking-[4px]">PAWS-HOMS-{lastSubmittedBooking.id}</span>
          </div>

          <button
            onClick={() => setIsSuccessMode(false)}
            className="w-full mt-6 py-2.5 bg-primary hover:bg-primary-container text-white font-bold rounded-full text-xs"
          >
            Create New Appointment
          </button>
        </div>
      ) : (
        /* Scheduler Form and Service Select Tabs */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Side */}
          <form onSubmit={handleBook} className="lg:col-span-7 space-y-4">
            {/* Service selector custom tab row */}
            <div className="grid grid-cols-3 gap-2 bg-surface-container p-1 rounded-xl border border-outline-variant">
              {(['Training', 'Grooming', 'Boarding'] as const).map((service) => (
                <button
                  key={service}
                  type="button"
                  onClick={() => setActiveTab(service)}
                  className={`py-3.5 rounded-lg font-display text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all ${
                    activeTab === service
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {service === 'Training' && <School className="w-4 h-4" />}
                  {service === 'Grooming' && <Scissors className="w-4 h-4" />}
                  {service === 'Boarding' && <ShelterHome className="w-4 h-4" />}
                  <span>{service}</span>
                </button>
              ))}
            </div>

            {/* Price Estimator box indicator */}
            <div className="bg-secondary-container/20 p-4 rounded-2xl border border-secondary-container/50 flex justify-between items-center">
              <div>
                <span className="text-xs font-mono text-on-secondary-container font-extrabold uppercase tracking-widest block">Standard rate</span>
                <span className="text-sm font-sans text-on-surface-variant font-medium">
                  {activeTab === 'Training' && '$65.00 flat rate per session'}
                  {activeTab === 'Grooming' && '$55.00 complete cut + wash'}
                  {activeTab === 'Boarding' && '$40.00 shelter suite / night'}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-sans text-on-surface-variant block">Calculated Total</span>
                <span className="font-display text-2xl font-extrabold text-primary flex items-center justify-end">
                  <DollarSign className="w-5 h-5 -mr-1" />
                  {calculatedPrice}.00
                </span>
              </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Pet Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Max"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline rounded-xl p-3 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Pet Breed</label>
                <input 
                  type="text"
                  placeholder="e.g. Labrador Retriever"
                  value={petBreed}
                  onChange={(e) => setPetBreed(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline rounded-xl p-3 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Owner Full Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Sarah Connor"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline rounded-xl p-3 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Contact Email Address</label>
                <input 
                  type="email"
                  required
                  placeholder="e.g. sarah@outlook.com"
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline rounded-xl p-3 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Preferred Date</label>
                <div className="relative">
                  <input 
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline rounded-xl p-3 text-sm text-on-background"
                  />
                </div>
              </div>

              {activeTab === 'Boarding' ? (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Number of Nights stay</label>
                  <input 
                    type="number"
                    min={1}
                    max={30}
                    value={numberOfDays}
                    onChange={(e) => setNumberOfDays(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-surface-container-low border border-outline rounded-xl p-3 text-sm"
                  />
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Time Slot</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline rounded-xl p-3 text-sm text-on-background"
                  >
                    <option value="09:00 AM">09:00 AM (Early bird)</option>
                    <option value="11:00 AM">11:00 AM (Late Morning)</option>
                    <option value="01:00 PM">01:00 PM (Early Afternoon)</option>
                    <option value="03:00 PM">03:00 PM (Late Afternoon)</option>
                    <option value="05:00 PM">05:00 PM (Catered slot)</option>
                  </select>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Special instructions / medical notes</label>
              <textarea 
                rows={2}
                placeholder="List any traits, allergies, or behaviors our handlers must know..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-surface-container-low border border-outline rounded-xl p-3 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-primary hover:bg-primary-container text-white font-bold rounded-full text-sm active:scale-95 transition-all shadow-md"
              id="confirm-booking-btn"
            >
              Verify & Confirm My Spot
            </button>
          </form>

          {/* Historical Schedule Queue Sidebar */}
          <div className="lg:col-span-5 bg-surface-container rounded-[2rem] p-5 md:p-6 border border-outline-variant self-stretch flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-4 text-on-background">
                <ListTodo className="w-5 h-5 text-secondary" />
                <h4 className="font-display text-lg font-bold">My active bookings queue</h4>
              </div>

              {bookings.length === 0 ? (
                <div className="text-center py-10 px-2 bg-white rounded-2xl border border-outline-variant">
                  <p className="text-sm font-sans text-on-surface-variant">No slots reserved yet.</p>
                  <p className="text-xs text-on-surface-variant/80 mt-1 max-w-[200px] mx-auto">Fill the scheduling sheet to reserves training or spa days!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {bookings.map((booking) => (
                    <div 
                      key={booking.id}
                      className="bg-white p-3.5 rounded-xl border border-outline-variant flex justify-between items-start text-xs sm:text-sm shadow-sm"
                    >
                      <div className="space-y-1 font-sans">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${
                            booking.serviceType === 'Training' ? 'bg-orange-500' :
                            booking.serviceType === 'Grooming' ? 'bg-indigo-500' : 'bg-green-500'
                          }`} />
                          <strong className="text-on-background">{booking.serviceType}</strong>
                        </div>
                        <p className="text-on-surface-variant text-xs">Guest: <strong>{booking.petName}</strong> • {booking.date}</p>
                        <p className="text-primary font-bold text-xs">Total: ${booking.totalPrice}.00</p>
                      </div>

                      <button
                        onClick={() => onCancelBooking(booking.id)}
                        className="p-1 px-2.5 bg-red-50 text-red-600 rounded-lg text-[10px] sm:text-xs font-bold hover:bg-red-100 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-surface-container-highest pt-4">
              <p className="text-xs text-on-surface-variant bg-white p-3 rounded-lg border border-outline-variant">
                📌 <strong>Policy check:</strong> All reservations can be canceled or rescheduled up to 12 hours prior to the slot with zero penalties.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
