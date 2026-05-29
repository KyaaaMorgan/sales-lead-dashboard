"use client"

import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Bot, Check, X, HelpCircle, Megaphone, Tag, Calendar, Activity } from "lucide-react"
import type { Conversation } from "@/lib/conversations-data"

function ScoreGauge({ score }: { score: number }) {
  const radius = 38
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const color =
    score >= 80
      ? "oklch(0.64 0.18 162)"
      : score >= 50
      ? "oklch(0.72 0.18 55)"
      : "oklch(0.58 0.22 27)"

  return (
    <div className="flex flex-col items-center gap-1 py-2">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
          <circle
            cx="48" cy="48" r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted"
          />
          <circle
            cx="48" cy="48" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-foreground leading-none">{score}</span>
          <span className="text-[10px] text-muted-foreground">/ 100</span>
        </div>
      </div>
      <p className="text-xs font-medium text-muted-foreground">Lead Score</p>
    </div>
  )
}

type BANTValue = "yes" | "no" | "unknown"

function BANTItem({ label, value }: { label: string; value: BANTValue }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      {value === "yes" && (
        <span className="flex items-center gap-1 text-[11px] font-medium text-[oklch(0.46_0.16_162)]">
          <Check className="w-3.5 h-3.5" /> Ya
        </span>
      )}
      {value === "no" && (
        <span className="flex items-center gap-1 text-[11px] font-medium text-[oklch(0.52_0.22_27)]">
          <X className="w-3.5 h-3.5" /> Tidak
        </span>
      )}
      {value === "unknown" && (
        <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
          <HelpCircle className="w-3.5 h-3.5" /> Belum tahu
        </span>
      )}
    </div>
  )
}

interface Props {
  conversation: Conversation
}

export function LeadContextPanel({ conversation }: Props) {
  return (
    <div className="flex flex-col h-full border-l border-border bg-card">
      <div className="px-4 py-3 border-b border-border shrink-0">
        <h3 className="text-xs font-semibold text-foreground">Konteks Lead</h3>
      </div>

      <ScrollArea className="flex-1">
        <div className="px-4 py-3 space-y-4">
          {/* Score Gauge */}
          <ScoreGauge score={conversation.score} />

          <Separator />

          {/* Key Info */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-semibold text-foreground uppercase tracking-wide">Info Utama</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <Tag className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-muted-foreground">Sumber</p>
                  <p className="text-xs font-medium text-foreground">{conversation.source}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Megaphone className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-muted-foreground">Campaign</p>
                  <p className="text-xs font-medium text-foreground">{conversation.campaign}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-muted-foreground">Kontak Pertama</p>
                  <p className="text-xs font-medium text-foreground">{conversation.firstContact}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* BANT */}
          <div className="space-y-1">
            <h4 className="text-[11px] font-semibold text-foreground uppercase tracking-wide mb-2">BANT</h4>
            <BANTItem label="Budget" value={conversation.bant.budget} />
            <BANTItem label="Authority" value={conversation.bant.authority} />
            <BANTItem label="Need" value={conversation.bant.need} />
            <BANTItem label="Timeline" value={conversation.bant.timeline} />
          </div>

          <Separator />

          {/* AI Recommendation */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-semibold text-foreground uppercase tracking-wide">Rekomendasi AI</h4>
            <div className="rounded-xl p-3 bg-primary/10 border border-primary/20">
              <div className="flex items-center gap-1.5 mb-2">
                <Bot className="w-3.5 h-3.5 text-primary" />
                <span className="text-[11px] font-semibold text-primary">Tindakan Selanjutnya</span>
              </div>
              <p className="text-[12px] text-foreground leading-relaxed">
                {conversation.aiRecommendation}
              </p>
            </div>
          </div>

          <Separator />

          {/* Recent Activity */}
          <div className="space-y-2 pb-4">
            <h4 className="text-[11px] font-semibold text-foreground uppercase tracking-wide">Aktivitas Terbaru</h4>
            <div className="space-y-3">
              {conversation.recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="mt-1 shrink-0">
                    <div className={cn("w-1.5 h-1.5 rounded-full", i === 0 ? "bg-primary" : "bg-muted-foreground/40")} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-foreground leading-snug">{item.text}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Activity className="w-2.5 h-2.5 text-muted-foreground/50" />
                      <p className="text-[10px] text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
