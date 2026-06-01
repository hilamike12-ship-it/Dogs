import React from 'react';
import { Dog } from '../types';
import { Heart, Calendar, CheckCircle2, User, Footprints } from 'lucide-react';

interface DogCardProps {
  dog: Dog;
  onOpenDetails: (dog: Dog) => void;
  isFavorited: boolean;
  onToggleFavorite: (dogId: string) => void;
}

export const DogCard: React.FC<DogCardProps> = ({
  dog,
  onOpenDetails,
  isFavorited,
  onToggleFavorite,
}) => {
  return (
    <div 
      className="bg-white rounded-3xl overflow-hidden soft-shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-surface-container flex flex-col h-full"
      id={`dog-card-${dog.id}`}
    >
      {/* Dog Photo Container */}
      <div className="relative h-64 overflow-hidden group">
        <img 
          src={dog.imageUrl} 
          alt={dog.name} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Favorite Icon */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dog.id);
          }}
          className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 shadow-md ${
            isFavorited 
              ? 'bg-primary text-white scale-110' 
              : 'bg-white/80 text-on-surface-variant hover:bg-white hover:text-primary'
          }`}
          aria-label="Toggle Favorite"
          id={`fav-btn-${dog.id}`}
        >
          <Heart className="w-5 h-5" fill={isFavorited ? "currentColor" : "none"} />
        </button>

        {/* Shelter Time Badge */}
        <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          <span>{dog.timeInShelter} here</span>
        </div>

        {/* Gender Symbol Badge */}
        <div className="absolute top-4 left-4 bg-white/90 text-on-surface px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
          <span className={`w-2 h-2 rounded-full ${dog.gender === 'Male' ? 'bg-blue-500' : 'bg-pink-500'}`} />
          {dog.gender}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-display text-2xl font-bold text-on-background tracking-tight">{dog.name}</h3>
          <span className="text-xs font-mono bg-surface-container px-2.5 py-1 rounded-md text-on-surface-variant border border-outline-variant">
            {dog.breed}
          </span>
        </div>

        {/* Description */}
        <p className="text-on-surface-variant text-sm line-clamp-2 md:line-clamp-3 mb-4 flex-grow font-sans">
          {dog.description}
        </p>

        {/* Technical specifications */}
        <div className="grid grid-cols-2 gap-2 text-xs text-on-surface-variant mb-4 font-mono bg-surface-container-low p-2.5 rounded-xl border border-surface-container">
          <div className="flex items-center gap-1.5">
            <Footprints className="w-3.5 h-3.5 text-secondary" />
            <span>Age: {dog.age} {dog.age === 1 ? 'year' : dog.age < 1 ? 'puppy' : 'years'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-secondary" />
            <span>Size: {dog.size}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {dog.trained && (
            <span className="px-2.5 py-1 bg-secondary-container/60 text-on-secondary-container text-[11px] rounded-full font-label font-bold flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5 stroke-[3]" /> Trained
            </span>
          )}
          {dog.goodWithKids && (
            <span className="px-2.5 py-1 bg-secondary-container/60 text-on-secondary-container text-[11px] rounded-full font-label font-bold flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5 stroke-[3]" /> Kids Friendly
            </span>
          )}
          {dog.active && (
            <span className="px-2.5 py-1 bg-secondary-container/60 text-on-secondary-container text-[11px] rounded-full font-label font-bold flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5 stroke-[3]" /> Energetic
            </span>
          )}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => onOpenDetails(dog)}
          className="w-full h-11 bg-primary hover:bg-primary-container text-on-primary font-bold rounded-full text-sm active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2 mt-auto"
          id={`view-details-${dog.id}`}
        >
          <span>Meet {dog.name}</span>
        </button>
      </div>
    </div>
  );
};
