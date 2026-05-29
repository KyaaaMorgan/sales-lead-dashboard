"use client"

import { type Lead } from "@/lib/data"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  MessageSquare,
  Mail,
  Phone,
  Tag,
  UserCheck,
  StickyNote,
  Sparkles,
  Building2,
  MapPin,
  Package,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

interface LeadDetailSheetProps {
  lead: Lead | null
  open: boolean
  onClose: () => void
}

function getScoreColor(score: number) {
  if (score >= 71) return "text-emerald-600 dark:text-emerald-400"
  if (score >= 41) return "text-amber-600 dark:text-amber-400"
  return "text-rose-600 dark:text-rose-400"
}

function getScoreProgressColor(score: number) {
  if (score >= 71) return "[&>div]:bg-emerald-500"
  if (score >= 41) return "[&>div]:bg-amber-500"
  return "[&>div]:bg-rose-500"
}

const STATUS_STYLES: Record<string, string> = {
  Cold: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  Warm: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Hot: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  Qualified: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
  Closed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
}

const TIMELINE_ICONS: Record<string, React.ReactNode> = {
  whatsapp: <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />,
  email: <Mail className="w-3.5 h-3.5 text-blue-500" />,
  call: <Phone className="w-3.5 h-3.5 text-violet-500" />,
  status_change: <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />,
  note: <StickyNote className="w-3.5 h-3.5 text-slate-500" />,
}

const TIMELINE_BG: Record<string, string> = {
  whatsapp: "bg-emerald-100 dark:bg-emerald-900/30",
  email: "bg-blue-100 dark:bg-blue-900/30",
  call: "bg-violet-100 dark:bg-violet-900/30",
  status_change: "bg-amber-100 dark:bg-amber-900/30",
  note: "bg-slate-100 dark:bg-slate-800",
}

function formatDateTime(dateStr: string) {
  return new Date(dateStr).toLocaleString("id-ID", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  })
}

export function LeadDetailSheet({ lead, open, onClose }: LeadDetailSheetProps) {
  if (!lead) return null

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg flex flex-col p-0 gap-0 overflow-hidden"
      >
        {/* Header */}
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-border shrink-0">
          <div className="flex items-start gap-4">
            <Avatar className="h-12 w-12 shrink-0">
              <AvatarFallback className="bg-primary text-primary-foreground font-bold text-sm">
                {lead.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <SheetTitle className="text-base font-bold text-foreground leading-tight">{lead.name}</SheetTitle>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Building2 className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{lead.company}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className={cn("text-[11px] font-medium px-2 py-0.5 rounded-full", STATUS_STYLES[lead.status])}>
                  {lead.status}
                </span>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[11px] text-muted-foreground">{lead.city}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Package className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[11px] text-muted-foreground">{lead.product}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Score gauge */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-muted-foreground font-medium">AI Lead Score</span>
              <span className={cn("text-lg font-bold tabular-nums", getScoreColor(lead.score))}>{lead.score}<span className="text-xs font-normal text-muted-foreground">/100</span></span>
            </div>
            <Progress value={lead.score} className={cn("h-2", getScoreProgressColor(lead.score))} />
          </div>
        </SheetHeader>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {/* AI Summary */}
          <div className="mx-6 mt-5 rounded-lg border border-primary/20 bg-accent/60 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">Ringkasan AI</span>
            </div>
            <p className="text-xs text-foreground/80 leading-relaxed">{lead.aiSummary}</p>
            <div className="mt-3 pt-3 border-t border-primary/10">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-foreground/70 leading-relaxed">
                  <span className="font-semibold text-foreground">Tindakan:</span> {lead.aiAction}
                </p>
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="px-6 mt-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Tindakan Cepat</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="h-9 gap-2 text-xs justify-start">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                Kirim WhatsApp
              </Button>
              <Button variant="outline" size="sm" className="h-9 gap-2 text-xs justify-start">
                <Tag className="w-3.5 h-3.5 text-amber-500" />
                Ubah Status
              </Button>
              <Button variant="outline" size="sm" className="h-9 gap-2 text-xs justify-start">
                <UserCheck className="w-3.5 h-3.5 text-violet-500" />
                Assign ke Sales
              </Button>
              <Button variant="outline" size="sm" className="h-9 gap-2 text-xs justify-start">
                <StickyNote className="w-3.5 h-3.5 text-slate-500" />
                Tambah Catatan
              </Button>
            </div>
          </div>

          {/* Timeline */}
          <div className="px-6 mt-5 pb-6">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-4">Timeline Interaksi</p>
            <div className="relative space-y-0">
              {lead.timeline.map((event, i) => (
                <div key={event.id} className="flex gap-3 group">
                  {/* Connector line */}
                  <div className="flex flex-col items-center">
                    <div className={cn("w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10", TIMELINE_BG[event.type])}>
                      {TIMELINE_ICONS[event.type]}
                    </div>
                    {i < lead.timeline.length - 1 && (
                      <div className="w-px flex-1 bg-border my-1" />
                    )}
                  </div>
                  <div className={cn("pb-4 min-w-0 flex-1", i === lead.timeline.length - 1 && "pb-0")}>
                    <p className="text-xs text-foreground leading-relaxed">{event.content}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-muted-foreground">{formatDateTime(event.timestamp)}</span>
                      {event.agent && (
                        <span className="text-[10px] text-muted-foreground/60">· {event.agent}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-6 py-4 border-t border-border bg-muted/30 shrink-0">
          <Button className="w-full h-9 gap-2 text-sm">
            Lihat Profil Lengkap
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
