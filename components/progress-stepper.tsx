import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Step {
  title: string
  description?: string
}

interface ProgressStepperProps {
  steps: Step[]
  currentStep: number
  onStepClick?: (step: number) => void
  className?: string
}

export function ProgressStepper({
  steps,
  currentStep,
  onStepClick,
  className,
}: ProgressStepperProps) {
  return (
    <div className={cn('w-full mb-8', className)}>
      <div className='relative flex items-center justify-between'>
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 w-full h-0.5 bg-secondary -z-10 -translate-y-1/2 rounded-full" />
        
        {/* Progress Line */}
        <div 
           className="absolute left-0 top-1/2 h-0.5 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-300 ease-in-out" 
           style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isCompleted = stepNumber < currentStep
          const isCurrent = stepNumber === currentStep
          const isClickable = onStepClick && (isCompleted || isCurrent)

          return (
            <div key={index} className='flex flex-col items-center gap-2 bg-transparent'>
              <button
                onClick={() => isClickable && onStepClick(stepNumber)}
                disabled={!isClickable}
                className={cn(
                  'relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200 bg-background',
                  isCompleted &&
                    'border-primary bg-primary text-primary-foreground',
                  isCurrent &&
                    'border-primary text-primary ring-4 ring-primary/20',
                  !isCompleted &&
                    !isCurrent &&
                    'border-muted-foreground/30 text-muted-foreground/50',
                  isClickable && 'cursor-pointer hover:scale-105'
                )}
              >
                {isCompleted ? (
                  <Check className='h-4 w-4' />
                ) : (
                  <span className='text-xs font-bold'>{stepNumber}</span>
                )}
              </button>
              <span 
                className={cn(
                  "text-[10px] font-medium uppercase tracking-wider absolute -bottom-6 transition-colors duration-200",
                  isCurrent ? "text-primary" : "text-muted-foreground/60"
                )}
              >
                {step.title}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
