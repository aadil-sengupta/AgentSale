import { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AuroraBackground } from '@/components/ui/aurora-background'

interface OnboardingLayoutProps {
  children: ReactNode
  title: string
  description?: string
  className?: string
}

export function OnboardingLayout({
  children,
  title,
  description,
  className,
}: OnboardingLayoutProps) {
  return (
    <AuroraBackground className="min-h-screen">
      <div className='container relative z-10 flex min-h-screen flex-col items-center justify-center py-10'>
        {/* Logo/Brand */}
        <div className='mb-8 text-center'>
          <h1 className='text-3xl font-serif tracking-tight text-foreground'>AgentSale</h1>
          <p className='text-sm text-muted-foreground mt-2'>
            AI-powered sales assistance
          </p>
        </div>

        {/* Main Content */}
        <div className={cn('w-full max-w-2xl', className)}>
          <div className='bg-card/50 backdrop-blur-md border border-white/10 rounded-xl shadow-xl p-8 md:p-10'>
             <div className='mb-8 text-center'>
                <h2 className='text-2xl font-semibold tracking-tight mb-2'>{title}</h2>
                {description && (
                  <p className='text-muted-foreground'>{description}</p>
                )}
             </div>
             {children}
          </div>
        </div>
        
        <div className="mt-8 text-center text-xs text-muted-foreground/60 font-mono">
           © 2026 AgentSale Inc. All rights reserved.
        </div>
      </div>
    </AuroraBackground>
  )
}
