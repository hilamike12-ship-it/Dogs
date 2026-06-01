import React, { useState } from 'react';
import { Dog, Application } from '../types';
import { X, Heart, ShieldAlert, Check, Users, Home, Award, Calendar, CheckSquare, Sparkles } from 'lucide-react';

interface DetailsModalProps {
  dog: Dog;
  onClose: () => void;
  onApplyForAdoption: (application: Omit<Application, 'id' | 'dateSubmitted' | 'status'>) => void;
}

export const DetailsModal: React.FC<DetailsModalProps> = ({
  dog,
  onClose,
  onApplyForAdoption,
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'apply'>('info');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    householdType: 'House with Yard',
    hasPets: false,
    experience: 'First-time owner',
    additionalInfo: '',
  });
  const [formStep, setFormStep] = useState<1 | 2>(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formStep === 1) {
      setFormStep(2);
      return;
    }
    
    // Final save
    onApplyForAdoption({
      dogId: dog.id,
      dogName: dog.name,
      dogImageUrl: dog.imageUrl,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      householdType: formData.householdType,
      hasPets: formData.hasPets,
      experience: formData.experience,
      additionalInfo: formData.additionalInfo,
    });
    
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Modal Container */}
      <div 
        className="bg-[#fff8f1] rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl relative border border-outline-variant transition-all scale-100 animate-in fade-in zoom-in duration-300"
        id="details-modal"
      >
        {/* Close Button right corner */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70 p-2 rounded-full backdrop-blur-md transition-all active:scale-95"
          id="close-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Dog Image & Quick Facts Banner */}
        <div className="w-full md:w-5/12 h-[260px] md:h-auto relative overflow-hidden flex flex-col bg-surface-container-high">
          <img 
            src={dog.imageUrl} 
            alt={dog.name} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 md:p-8">
            <span className="bg-primary px-3 py-1 text-white rounded-full text-xs font-bold w-fit mb-2">
              Waiting {dog.timeInShelter}
            </span>
            <h2 className="font-display text-4xl font-bold text-white tracking-tight leading-none mb-2">{dog.name}</h2>
            <p className="text-white/80 text-sm font-mono">{dog.breed} • {dog.age} years old</p>
          </div>
        </div>

        {/* Right Side: Tabbed Interface Contents */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col overflow-y-auto max-h-[60vh] md:max-h-[90vh]">
          {/* Navigation Tab list */}
          <div className="flex border-b border-surface-container-highest mb-6 gap-2">
            <button
              onClick={() => { setActiveTab('info'); setIsSubmitted(false); setFormStep(1); }}
              className={`pb-3 px-4 font-display text-lg font-bold border-b-2 transition-all duration-200 ${
                activeTab === 'info' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
              id="tab-dog-info"
            >
              Meet {dog.name}
            </button>
            <button
              onClick={() => setActiveTab('apply')}
              className={`pb-3 px-4 font-display text-lg font-bold border-b-2 transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === 'apply' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
              id="tab-apply-adopt"
            >
              Adopt Application
              <Sparkles className="w-4 h-4 text-primary-container" />
            </button>
          </div>

          {/* TAB 1: Detailed Specifications */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              {/* Core Description Quote */}
              <div className="bg-primary/5 p-4 rounded-2xl border-l-4 border-primary">
                <p className="font-sans italic text-on-surface-variant text-base leading-relaxed">
                  "{dog.description}"
                </p>
              </div>

              {/* Bio & Story */}
              <div>
                <h4 className="font-display text-xl font-bold text-on-background mb-2">My Backstory</h4>
                <p className="font-sans text-on-surface-variant leading-relaxed text-sm md:text-base">
                  {dog.story}
                </p>
              </div>

              {/* Traits Lists */}
              <div>
                <h4 className="font-display text-lg font-bold text-on-background mb-2">Dog Profile</h4>
                <div className="flex flex-wrap gap-2">
                  {dog.personality.map((trait, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-xs font-semibold border border-outline-variant"
                    >
                      🌟 {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* Medical & Shelter Facts */}
              <div className="bg-surface-container rounded-2xl p-5 border border-outline-variant space-y-3">
                <h4 className="font-display text-lg font-bold text-on-background flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-secondary" /> Healthy & Ready
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-secondary stroke-[3]" />
                    <span><strong>Vaccinated:</strong> {dog.vaccinated ? 'Yes, Up-to-date' : 'First dose done'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-secondary stroke-[3]" />
                    <span><strong>Spayed / Neutered:</strong> {dog.spayedNeutered ? 'Completed' : 'Scheduled'}</span>
                  </div>
                  <div className="flex items-center gap-2 md:col-span-2">
                    <Check className="w-4 h-4 text-secondary stroke-[3]" />
                    <span><strong>Medical Check:</strong> {dog.health}</span>
                  </div>
                </div>
              </div>

              {/* Quick Summary Chips */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-secondary-container/20 p-3 rounded-xl border border-secondary-container/40">
                  <p className="text-xs text-on-secondary-container font-mono uppercase tracking-wider mb-1">Kids Friendly</p>
                  <p className="font-display text-base font-bold text-secondary">{dog.goodWithKids ? 'Highly recommended' : 'Adult-only home'}</p>
                </div>
                <div className="bg-secondary-container/20 p-3 rounded-xl border border-secondary-container/40">
                  <p className="text-xs text-on-secondary-container font-mono uppercase tracking-wider mb-1">Energy level</p>
                  <p className="font-display text-base font-bold text-secondary">{dog.active ? 'Spirited & Playful' : 'Gentle & Mellow'}</p>
                </div>
                <div className="bg-secondary-container/20 p-3 rounded-xl border border-secondary-container/40">
                  <p className="text-xs text-on-secondary-container font-mono uppercase tracking-wider mb-1">Training Level</p>
                  <p className="font-display text-base font-bold text-secondary">{dog.trained ? 'Commands Ready' : 'Needs basic guide'}</p>
                </div>
              </div>

              {/* Application Call to Action Button */}
              <button
                onClick={() => setActiveTab('apply')}
                className="w-full py-3.5 bg-primary hover:bg-primary-container text-white rounded-full font-headline text-base font-bold shadow-md hover:shadow-lg transition-all text-center flex items-center justify-center gap-2"
                id="modal-apply-btn"
              >
                <Heart className="w-5 h-5 fill-current" />
                <span>Begin Adoption Profile Adoption</span>
              </button>
            </div>
          )}

          {/* TAB 2: Adoption Form Multi-step Wizard */}
          {activeTab === 'apply' && (
            <div className="flex-grow flex flex-col justify-between">
              {isSubmitted ? (
                /* Success View */
                <div className="text-center py-8 px-4 flex flex-col items-center justify-center my-auto animate-in fade-in duration-500">
                  <div className="w-16 h-16 bg-secondary-container text-secondary rounded-full flex items-center justify-center mb-4 shadow-md">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-on-background mb-2">Application Submitted!</h4>
                  <p className="text-on-surface-variant font-sans text-sm md:text-base leading-relaxed max-w-md mx-auto mb-6">
                    Hooray! Your adoption request for <strong>{dog.name}</strong> was submitted to our counselor queue. You can track this status in real-time under the <strong>Adopt page tracker</strong>!
                  </p>
                  <button
                    onClick={onClose}
                    className="px-8 py-2 bg-primary text-white rounded-full font-bold shadow-md hover:brightness-110 active:scale-95 transition-all text-sm"
                  >
                    Close Profile Window
                  </button>
                </div>
              ) : (
                /* The Active Form Form */
                <form onSubmit={handleSubmit} className="space-y-5 flex flex-col flex-grow justify-between h-full">
                  <div>
                    {/* Stepper Header indicator */}
                    <div className="flex justify-between items-center bg-surface-container py-2.5 px-4 rounded-xl border border-outline-variant mb-5">
                      <span className="text-xs font-mono text-on-surface-variant font-bold">
                        STEP {formStep} of 2: {formStep === 1 ? 'Personal Contact' : 'Home & Care profile'}
                      </span>
                      <div className="flex gap-1">
                        <span className={`w-3 h-3 rounded-full ${formStep >= 1 ? 'bg-primary' : 'bg-outline-variant'}`} />
                        <span className={`w-3 h-3 rounded-full ${formStep >= 2 ? 'bg-primary' : 'bg-outline-variant'}`} />
                      </div>
                    </div>

                    {formStep === 1 ? (
                      /* STEP 1: Personal Details */
                      <div className="space-y-4 animate-in fade-in duration-300">
                        <div className="space-y-1">
                          <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Full Name</label>
                          <input 
                            type="text"
                            required
                            placeholder="e.g. Michael Jordan"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="w-full bg-surface border border-outline rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-on-background"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Email address</label>
                            <input 
                              type="email"
                              required
                              placeholder="e.g. jordan@example.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full bg-surface border border-outline rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-on-background"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Phone number</label>
                            <input 
                              type="tel"
                              required
                              placeholder="e.g. +1 (555) 019-2834"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full bg-surface border border-outline rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-on-background"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Household Property Type</label>
                          <select 
                            value={formData.householdType}
                            onChange={(e) => setFormData({ ...formData, householdType: e.target.value })}
                            className="w-full bg-surface border border-outline rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary focus:focus:border-transparent text-sm text-on-background"
                          >
                            <option value="House with Yard">House with Private Yard</option>
                            <option value="House with Shared Space">House with Shared Yard/Park</option>
                            <option value="Apartment">Apartment (No yard)</option>
                            <option value="Townhouse / Condo">Townhouse / Condo</option>
                            <option value="Farm / Open Countryside">Farm / Open Countryside</option>
                          </select>
                        </div>
                      </div>
                    ) : (
                      /* STEP 2: Pet experience and Household facts */
                      <div className="space-y-4 animate-in fade-in duration-300">
                        {/* Pet check radio toggle */}
                        <div className="flex items-center justify-between bg-surface-container rounded-xl p-3.5 border border-outline-variant">
                          <div>
                            <span className="block text-sm font-bold text-on-background">Other Pets in household?</span>
                            <span className="text-xs text-on-surface-variant">Do you have other cats, dogs, or small pets?</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, hasPets: true })}
                              className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                                formData.hasPets 
                                  ? 'bg-primary text-white border-primary' 
                                  : 'bg-surface border-outline text-on-surface-variant hover:bg-surface-container-high'
                              }`}
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, hasPets: false })}
                              className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                                !formData.hasPets 
                                  ? 'bg-primary text-white border-primary' 
                                  : 'bg-surface border-outline text-on-surface-variant hover:bg-surface-container-high'
                              }`}
                            >
                              No
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Owner Experience Level</label>
                          <select 
                            value={formData.experience}
                            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                            className="w-full bg-surface border border-outline rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-on-background"
                          >
                            <option value="First-time owner">First-time Owner (Very eager to learn!)</option>
                            <option value="Experienced">Experienced Owner (Had 1-2 pets previously)</option>
                            <option value="Expert Caretaker">Extensive Experience (Trained, bred or rescued)</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Tell us why you wanted to join with {dog.name}!</label>
                          <textarea 
                            rows={4}
                            required
                            placeholder="Tell us about your home routines and love for pets..."
                            value={formData.additionalInfo}
                            onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                            className="w-full bg-surface border border-outline rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-on-background font-sans"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-3 pt-6 border-t border-surface-container-highest">
                    {formStep === 2 && (
                      <button
                        type="button"
                        onClick={() => setFormStep(1)}
                        className="flex-1 py-3 border-2 border-outline hover:bg-surface-container-high text-on-background rounded-full font-bold text-sm active:scale-95 transition-all text-center"
                      >
                        Back
                      </button>
                    )}
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-primary hover:bg-primary-container text-white rounded-full font-bold text-sm active:scale-95 transition-all text-center"
                      id="form-submit-btn"
                    >
                      {formStep === 1 ? 'Next: Home Questionnaire' : `Submit Adoption request for ${dog.name}`}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
