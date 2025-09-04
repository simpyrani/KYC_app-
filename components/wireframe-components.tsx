"use client"

import type React from "react"
import { CheckCircle, Wifi, WifiOff } from "lucide-react"

// Wireframe Container Component
export function WireframeContainer({
  title,
  subtitle,
  children,
  status = "default",
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
  status?: "default" | "success" | "error" | "offline"
}) {
  const statusColors = {
    default: "border-border",
    success: "border-green-500",
    error: "border-red-500",
    offline: "border-orange-500",
  }

  return (
    <div
      className={`w-80 h-[600px] border-2 ${statusColors[status]} rounded-xl bg-background shadow-lg overflow-hidden`}
    >
      {/* Status Bar */}
      <div className="h-6 bg-muted flex items-center justify-between px-3 text-xs">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          {status === "offline" ? <WifiOff className="h-3 w-3" /> : <Wifi className="h-3 w-3" />}
          <div className="w-6 h-3 border border-foreground rounded-sm">
            <div className="w-4 h-1 bg-foreground rounded-sm mt-0.5 ml-0.5"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="p-4 border-b bg-primary text-primary-foreground">
        <h2 className="font-semibold text-lg">{title}</h2>
        {subtitle && <p className="text-sm opacity-90">{subtitle}</p>}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">{children}</div>
    </div>
  )
}

// Large Button Component for wireframes
export function WireframeButton({
  children,
  variant = "primary",
  size = "large",
  icon,
  disabled = false,
}: {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline"
  size?: "large" | "medium"
  icon?: React.ReactNode
  disabled?: boolean
}) {
  const variants = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border-2 border-primary text-primary bg-background",
  }

  const sizes = {
    large: "h-14 text-lg px-6",
    medium: "h-10 text-base px-4",
  }

  return (
    <button
      className={`
        ${variants[variant]} 
        ${sizes[size]} 
        w-full rounded-lg font-medium flex items-center justify-center gap-2
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"}
      `}
      disabled={disabled}
    >
      {icon}
      {children}
    </button>
  )
}

// Document Card Component
export function DocumentCard({
  title,
  description,
  icon,
  selected = false,
  onClick,
}: {
  title: string
  description: string
  icon: React.ReactNode
  selected?: boolean
  onClick?: () => void
}) {
  return (
    <div
      className={`
        p-4 border-2 rounded-lg cursor-pointer transition-all
        ${selected ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}
      `}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="text-primary">{icon}</div>
        <div className="flex-1">
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {selected && <CheckCircle className="h-5 w-5 text-primary" />}
      </div>
    </div>
  )
}
