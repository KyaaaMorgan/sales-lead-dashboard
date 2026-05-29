"use client"

import { LEADS, KANBAN_STAGES, type Lead, type KanbanStage } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Clock } from "lucide-react"

function getScoreColor(score: number) {
  if (score >= 71) return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
  if (score >= 41) return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
  return "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
}

function getSourceColor(source: string) {
  const colors: Record<string, string> = {
    "Google Ads": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    "Meta Ads": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
    "Organic": "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
    "Referral": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    "TikTok Ads": "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  }
  return colors[source] ?? "bg-muted text-muted-foreground"
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m lalu`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}j lalu`
  return `${Math.floor(hrs / 24)}h lalu`
}

const STAGE_LABELS: Record<KanbanStage, string> = {
  New: "Baru",
  Contacted: "Dihubungi",
  Qualified: "Kualifikasi",
  Negotiation: "Negosiasi",
  Closed: "Tertutup",
}

const STAGE_COLORS: Record<KanbanStage, string> = {
  New: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300",
  Contacted: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
  Qualified: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300",
  Negotiation: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
  Closed: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
}

interface KanbanCardProps {
  lead: Lead
  onClick: (lead: Lead) => void
}

function KanbanCard({ lead, onClick }: KanbanCardProps) {
  return (
    <div
      onClick={() => onClick(lead)}
      className="bg-card border border-border rounded-lg p-3 shadow-sm cursor-pointer hover:shadow-md hover:border-primary/30 transition-all duration-150 group"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium text-card-foreground leading-tight group-hover:text-primary transition-colors">{lead.name}</p>
        <span className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded-full shrink-0", getScoreColor(lead.score))}>
          {lead.score}
        </span>
      </div>
      <p className="text-[11px] text-muted-foreground mb-2 truncate">{lead.company}</p>
      <div className="flex items-center justify-between">
        <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full", getSourceColor(lead.source))}>
          {lead.source}
        </span>
        <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Clock className="w-2.5 h-2.5" />
          {timeAgo(lead.entryTime)}
        </span>
      </div>
    </div>
  )
}

interface KanbanBoardProps {
  onLeadClick: (lead: Lead) => void
}

export function KanbanBoard({ onLeadClick }: KanbanBoardProps) {
  const grouped = KANBAN_STAGES.reduce((acc, stage) => {
    acc[stage] = LEADS.filter((l) => l.stage === stage)
    return acc
  }, {} as Record<KanbanStage, Lead[]>)

  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {KANBAN_STAGES.map((stage) => {
        const stageLeads = grouped[stage]
        return (
          <div key={stage} className="flex-shrink-0 w-56">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className={cn("text-[11px] font-semibold px-2 py-0.5 rounded-full", STAGE_COLORS[stage])}>
                  {STAGE_LABELS[stage]}
                </span>
              </div>
              <span className="text-xs text-muted-foreground font-medium">{stageLeads.length}</span>
            </div>
            <div className="space-y-2 min-h-20">
              {stageLeads.map((lead) => (
                <KanbanCard key={lead.id} lead={lead} onClick={onLeadClick} />
              ))}
              {stageLeads.length === 0 && (
                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                  <p className="text-[11px] text-muted-foreground">Belum ada lead</p>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
