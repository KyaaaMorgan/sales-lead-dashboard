"use client"

import { Search, Bell, Sun, Moon, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

interface TopbarProps {
  isDark: boolean
  onToggleDark: () => void
  pageTitle: string
}

const PAGE_TITLES: Record<string, string> = {
  dashboard: "Dashboard",
  leads: "Manajemen Leads",
  conversations: "Conversations",
  analytics: "Analytics",
  settings: "Settings",
}

export function Topbar({ isDark, onToggleDark, pageTitle }: TopbarProps) {
  return (
    <header className="h-16 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex items-center px-6 gap-4 shrink-0">
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-foreground">{PAGE_TITLES[pageTitle] ?? pageTitle}</h1>
      </div>

      {/* Search */}
      <div className="relative w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
        <Input
          placeholder="Cari lead, perusahaan..."
          className="pl-9 h-8 text-sm bg-muted border-0 focus-visible:ring-1"
        />
      </div>

      {/* Dark mode toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleDark}
        className="h-8 w-8 text-muted-foreground hover:text-foreground"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </Button>

      {/* Notifications */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-muted-foreground hover:text-foreground relative"
        aria-label="Notifications"
      >
        <Bell className="w-4 h-4" />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-500" />
      </Button>

      {/* User avatar */}
      <div className="flex items-center gap-2 cursor-pointer select-none">
        <Avatar className="h-7 w-7">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">RD</AvatarFallback>
        </Avatar>
        <div className="hidden sm:flex flex-col leading-none">
          <span className="text-xs font-medium text-foreground">Rina Dewi</span>
          <span className="text-[10px] text-muted-foreground">Sales Manager</span>
        </div>
        <ChevronDown className="w-3 h-3 text-muted-foreground" />
      </div>
    </header>
  )
}
