import { ReactNode } from 'react';

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  workflow: string[];
  deliverables: string;
  className?: string;
}

export default function ServiceCard({ 
  icon, 
  title, 
  description, 
  workflow, 
  deliverables, 
  className = '' 
}: ServiceCardProps) {
  return (
    <div className={`service-card bg-white rounded-xl p-6 ${className}`} data-testid={`service-card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="service-icon w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h4 className="text-xl font-bold text-primary mb-2">{title}</h4>
      <p className="text-muted-foreground text-sm mb-4">{description}</p>
      
      {/* Workflow */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 overflow-x-auto pb-2">
        {workflow.map((step, index) => (
          <span key={index} className={`whitespace-nowrap ${index < workflow.length - 1 ? 'workflow-arrow' : ''}`}>
            {step}
          </span>
        ))}
      </div>
      
      <div className="pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">
          <strong>Deliverables:</strong> {deliverables}
        </p>
      </div>
    </div>
  );
}
