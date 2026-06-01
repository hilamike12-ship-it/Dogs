import React, { useState } from 'react';
import { Dog } from '../types';
import { DOGS_DATA } from '../data/dogs';
import { HelpCircle, ChevronRight, Award, Compass, Heart, Footprints } from 'lucide-react';

interface QuizSectionProps {
  onSelectDog: (dog: Dog) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({ onSelectDog }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState({
    activity: '',
    household: '',
    training: '',
    size: '',
  });
  const [resultDog, setResultDog] = useState<Dog | null>(null);

  const questions = [
    {
      key: 'activity',
      title: 'How active is your ideal daily routine?',
      icon: <Compass className="w-8 h-8 text-primary" />,
      options: [
        { label: 'High energy! Looking for a running/hiking companion.', value: 'active' },
        { label: 'Moderate. Normal walks in the park and casual playtime.', value: 'moderate' },
        { label: 'Low key. Happy with cozy afternoon snuggles on the couch.', value: 'lazy' },
      ]
    },
    {
      key: 'household',
      title: 'Who is currently living in your loving home?',
      icon: <HelpCircle className="w-8 h-8 text-primary" />,
      options: [
        { label: 'Families with small kids or active youngsters.', value: 'kids' },
        { label: 'Adults only / peaceful household.', value: 'adults' },
      ]
    },
    {
      key: 'training',
      title: 'Are you looking for a fully house-trained pup or up for a fun coaching lesson?',
      icon: <Award className="w-8 h-8 text-primary" />,
      options: [
        { label: 'Must already understand house manners & obedience.', value: 'trained' },
        { label: 'I am excited to guide and train a young learner!', value: 'beginner' },
      ]
    },
    {
      key: 'size',
      title: 'What size dog fits best into your dwelling?',
      icon: <Footprints className="w-8 h-8 text-primary" />,
      options: [
        { label: 'Small size (perfect for apartments & warm laps)', value: 'Small' },
        { label: 'Medium size (versatile and compact)', value: 'Medium' },
        { label: 'Large or Extra Large size (grand guardian space)', value: 'Large' },
      ]
    }
  ];

  const handleSelectOption = (value: string) => {
    const currentKey = questions[currentStep].key;
    const updatedAnswers = { ...quizAnswers, [currentKey]: value };
    setQuizAnswers(updatedAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate best dog!
      calculateBestMatch(updatedAnswers);
    }
  };

  const calculateBestMatch = (answers: typeof quizAnswers) => {
    let bestDog = DOGS_DATA[0];
    let highestScore = -999;

    DOGS_DATA.forEach((dog) => {
      let score = 0;

      // Activity comparison
      if (answers.activity === 'active' && dog.active) score += 3;
      if (answers.activity === 'lazy' && !dog.active) score += 3;
      if (answers.activity === 'moderate') score += 1;

      // Kids comparison
      if (answers.household === 'kids' && dog.goodWithKids) score += 4;
      if (answers.household === 'adults') score += 2; // fits either

      // Training comparison
      if (answers.training === 'trained' && dog.trained) score += 3;
      if (answers.training === 'beginner' && dog.ageCategory === 'Puppy') score += 3;

      // Size comparison
      if (answers.size === dog.size) {
        score += 4;
      } else if (answers.size === 'Large' && dog.size === 'Extra Large') {
        score += 3;
      }

      if (score > highestScore) {
        highestScore = score;
        bestDog = dog;
      }
    });

    setResultDog(bestDog);
    setCurrentStep(questions.length); // Results step
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setQuizAnswers({
      activity: '',
      household: '',
      training: '',
      size: '',
    });
    setResultDog(null);
  };

  return (
    <div 
      className="bg-surface-container-low rounded-[2.5rem] p-6 md:p-10 border border-outline-variant soft-shadow text-center"
      id="quiz-section-container"
    >
      {currentStep < questions.length ? (
        /* Question screen card */
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex justify-center mb-2">
            <div className="bg-primary/10 p-4 rounded-full shadow-inner animate-bounce">
              {questions[currentStep].icon}
            </div>
          </div>
          
          <span className="text-xs font-mono font-bold tracking-wider text-primary uppercase">
            Question {currentStep + 1} of {questions.length}
          </span>
          
          <h3 className="font-display text-2xl md:text-3xl font-extrabold text-on-background leading-snug">
            {questions[currentStep].title}
          </h3>

          <div className="space-y-3 pt-4">
            {questions[currentStep].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectOption(option.value)}
                className="w-full text-left p-4 md:p-5 bg-white text-on-background border-2 border-outline-variant rounded-2xl hover:border-primary font-sans font-medium text-sm md:text-base transition-all active:scale-[0.99] hover:bg-primary/5 flex justify-between items-center group shadow-sm"
              >
                <span>{option.label}</span>
                <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-all group-hover:translate-x-1" />
              </button>
            ))}
          </div>

          {/* Stepper Dots */}
          <div className="flex justify-center gap-1.5 pt-4">
            {questions.map((_, idx) => (
              <span 
                key={idx} 
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentStep ? 'w-8 bg-primary' : 'w-2.5 bg-outline-variant'
                }`}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Match Result Screen */
        resultDog && (
          <div className="max-w-xl mx-auto space-y-6 animate-in fade-in duration-500">
            <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold font-mono tracking-wider uppercase">
              ✨ 100% Personality Match! ✨
            </span>
            
            <h3 className="font-display text-3xl md:text-4xl font-extrabold text-on-background">
              Meet Your Furry Soulmate: <span className="text-primary">{resultDog.name}</span>
            </h3>
            
            <p className="text-on-surface-variant font-sans text-sm md:text-base max-w-md mx-auto">
              Based on your unique habits, home size, and active parameters, our matchmaking calculator thinks <strong>{resultDog.name} ({resultDog.breed})</strong> is the absolute perfect addition to your home life!
            </p>

            {/* Micro Match Card */}
            <div className="bg-white rounded-3xl overflow-hidden border border-outline-variant shadow-lg flex flex-col md:flex-row items-stretch text-left group">
              <div className="w-full md:w-5/12 h-44 md:h-auto relative">
                <img 
                  src={resultDog.imageUrl} 
                  alt={resultDog.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display text-2xl font-bold text-on-background mb-1">{resultDog.name}</h4>
                  <p className="text-xs font-mono text-primary uppercase mb-2">{resultDog.breed} • {resultDog.age} years old</p>
                  <p className="text-on-surface-variant font-sans text-xs line-clamp-3 mb-4">
                    {resultDog.description}
                  </p>
                </div>
                <button
                  onClick={() => onSelectDog(resultDog)}
                  className="w-full py-2 bg-primary hover:bg-primary-container text-white rounded-full font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition-all"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Meet {resultDog.name} Instantly</span>
                </button>
              </div>
            </div>

            <div className="flex gap-3 justify-center pt-4">
              <button
                onClick={resetQuiz}
                className="px-6 py-2.5 border border-outline text-on-surface font-sans font-bold text-sm rounded-full hover:bg-surface-container transition-all"
              >
                Retake Personality Matcher
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
