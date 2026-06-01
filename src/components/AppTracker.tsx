import React from 'react';
import { Application } from '../types';
import { CheckCircle2, AlertCircle, FileText, Calendar, Trash2, Heart, ShieldEllipsis } from 'lucide-react';

interface AppTrackerProps {
  applications: Application[];
  onWithdrawApplication: (appId: string) => void;
}

export const AppTracker: React.FC<AppTrackerProps> = ({
  applications,
  onWithdrawApplication,
}) => {
  // If we have no applications, let's render a pleasant empty state
  if (applications.length === 0) {
    return (
      <div className="bg-white rounded-[2rem] p-8 md:p-12 text-center border border-surface-container soft-shadow max-w-xl mx-auto flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-surface-container-low text-primary rounded-full flex items-center justify-center mb-4">
          <FileText className="w-8 h-8" />
        </div>
        <h4 className="font-display text-2xl font-bold text-on-background mb-2">No Active Applications</h4>
        <p className="text-on-surface-variant font-sans text-sm md:text-base leading-relaxed mb-6">
          You haven't filed any rescue requests yet. Visit our available dogs gallery, select a companion, and click the <strong>Adopt Application</strong> tab to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6" id="app-tracker-dashboard">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <Heart className="w-5 h-5 fill-current" />
        </div>
        <h3 className="font-display text-2xl font-bold text-on-background">Your Adoption Queue Status</h3>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {applications.map((app) => {
          // Define evaluation steps for the indicator bar
          const steps = [
            { label: 'Paperwork Filed', desc: 'Application received and registered.' },
            { label: 'Reviewing', desc: 'Counselor evaluation & background check.' },
            { label: 'Home Visit Meetup', desc: 'Virtual or physical environment check.' },
            { label: 'Approved!', desc: 'Final signature & dog collection schedule!' }
          ];

          // Determine current step index based on Application status
          let currentStepIndex = 0;
          if (app.status === 'Under Review') currentStepIndex = 1;
          if (app.status === 'Approved') currentStepIndex = 2; // Approved translates to Home Visit Stage or Approval
          if (app.status === 'Adopted') currentStepIndex = 3;

          return (
            <div 
              key={app.id}
              className="bg-white rounded-3xl border border-outline-variant p-6 shadow-md hover:shadow-lg transition-all"
              id={`app-card-${app.id}`}
            >
              {/* Card Header information */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-surface-container-highest pb-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border border-outline-variant">
                    <img src={app.dogImageUrl} alt={app.dogName} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold text-on-background">Request for {app.dogName}</h4>
                    <span className="text-xs font-mono text-on-surface-variant">ID: #{app.id} • Filed on {app.dateSubmitted}</span>
                  </div>
                </div>

                {/* Badges & Actions */}
                <div className="flex items-center gap-2">
                  <span className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                    app.status === 'Adopted' ? 'bg-secondary-container text-on-secondary-container' :
                    app.status === 'Approved' ? 'bg-secondary-container/60 text-secondary' :
                    app.status === 'Under Review' ? 'bg-blue-50 text-blue-700' :
                    'bg-orange-50 text-orange-700'
                  }`}>
                    {app.status}
                  </span>

                  <button
                    onClick={() => onWithdrawApplication(app.id)}
                    className="p-2 text-on-surface-variant hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    title="Withdraw Application"
                    id={`withdraw-btn-${app.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Progress Stepper row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                {steps.map((step, idx) => {
                  const isCompleted = idx < currentStepIndex;
                  const isCurrent = idx === currentStepIndex;
                  const isPending = idx > currentStepIndex;

                  return (
                    <div key={idx} className="flex md:flex-col items-center md:items-start gap-3 relative z-10">
                      {/* Round Dot Symbol */}
                      <div className="flex items-center justify-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                          isCompleted ? 'bg-secondary text-white' :
                          isCurrent ? 'bg-primary text-white scale-110 ring-4 ring-primary/20' :
                          'bg-surface-container-highest text-on-surface-variant'
                        }`}>
                          {isCompleted ? <CheckCircle2 className="w-5 h-5 stroke-[2.5]" /> : idx + 1}
                        </div>
                      </div>

                      {/* Labels and short texts */}
                      <div className="flex-1 md:mt-2">
                        <p className={`font-display text-sm font-bold ${
                          isCurrent ? 'text-primary' : isCompleted ? 'text-secondary' : 'text-on-surface-variant'
                        }`}>{step.label}</p>
                        <p className="font-sans text-xs text-on-surface-variant leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}

                {/* Connector line for large screen */}
                <div className="hidden md:block absolute top-4 left-4 right-1/4 h-[2px] bg-surface-container-highest -z-0">
                  <div 
                    className="h-full bg-secondary transition-all duration-500" 
                    style={{ width: `${(currentStepIndex / 3) * 100}%` }}
                  />
                </div>
              </div>

              {/* Supplemental counselor notes box */}
              <div className="mt-6 bg-surface-container p-4 rounded-2xl text-xs sm:text-sm font-sans text-on-surface-variant border border-outline-variant flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <strong className="text-on-background font-display font-medium block mb-0.5">Shelter Officer Comment:</strong>
                  {app.status === 'Pending' && "Your forms were logged safely! Our standard review cycle takes exactly 24-48 hours. Please keep your phone line active."}
                  {app.status === 'Under Review' && "Counselor Janet is examining your pet companion history questionnaire. All signs point positive!"}
                  {app.status === 'Approved' && "Your home check questionnaire was approved! Let's arrange a virtual video walkthrough of your backyard space this Wednesday at 4 PM."}
                  {app.status === 'Adopted' && "Congratulations! Papers signed, fees finalized, and pet collar custom-ordered. Cooper is officially part of your beautiful home!"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
