import * as React from "react"
import { cn } from "@/lib/utils"
import { GlowingEffect } from "./glowing-effect"

interface GoldCardProps extends React.HTMLAttributes<HTMLDivElement> {
  goldShimmer?: boolean
  shimmerDisabled?: boolean
  shimmerBlur?: number
  shimmerProximity?: number
  shimmerSpread?: number
  shimmerBorderWidth?: number
  shimmerMovementDuration?: number
}

const GoldCard = React.forwardRef<HTMLDivElement, GoldCardProps>(
  ({ 
    className, 
    goldShimmer = true,
    shimmerDisabled = false,
    shimmerBlur = 0,
    shimmerProximity = 64,
    shimmerSpread = 40,
    shimmerBorderWidth = 2,
    shimmerMovementDuration = 2,
    children,
    ...props 
  }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative rounded-lg border bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    >
      {goldShimmer && (
        <GlowingEffect
          variant="gold"
          disabled={shimmerDisabled}
          blur={shimmerBlur}
          proximity={shimmerProximity}
          spread={shimmerSpread}
          borderWidth={shimmerBorderWidth}
          movementDuration={shimmerMovementDuration}
          glow={true}
        />
      )}
      {children}
    </div>
  )
)
GoldCard.displayName = "GoldCard"

const GoldCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative flex flex-col space-y-1.5 p-6 z-10", className)}
    {...props}
  />
))
GoldCardHeader.displayName = "GoldCardHeader"

const GoldCardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
GoldCardTitle.displayName = "GoldCardTitle"

const GoldCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
GoldCardDescription.displayName = "GoldCardDescription"

const GoldCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("relative p-6 pt-0 z-10", className)} {...props} />
))
GoldCardContent.displayName = "GoldCardContent"

const GoldCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative flex items-center p-6 pt-0 z-10", className)}
    {...props}
  />
))
GoldCardFooter.displayName = "GoldCardFooter"

export { 
  GoldCard, 
  GoldCardHeader, 
  GoldCardFooter, 
  GoldCardTitle, 
  GoldCardDescription, 
  GoldCardContent 
}
