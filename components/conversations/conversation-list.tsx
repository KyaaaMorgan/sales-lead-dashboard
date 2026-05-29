"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search } from "lucide-react"
import type { Conversation } from "@/lib/conversations-data"

const TABS = ["All", "Hot", "Warm", "Cold", "Unread"] as const
type Tab = (typeof TABS)[number]

function ScoreDot({ score }: { score: number }) {
  const color =
    score >= 80
      ? "bg-[oklch(0.64_0.18_162)]"
      : score >= 50
      ? "bg-[oklch(0.72_0.18_55)]"
      : "bg-[oklch(0.58_0.22_27)]"
  return <span className={cn("inline-block w-2 h-2 rounded-full shrink-0", color)} />
}

interface Props {
  conversations: Conversation[]
  activeId: string
  onSelect: (id: string) => void
}

export function ConversationList({ conversations, activeId, onSelect }: Props) {
  const [search, setSearch] = useState("")
  const [tab, setTab] = useState<Tab>("All")

  const filtered = conversations.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(search.toLowerCase())

    const matchTab =
      tab === "All"
        ? true
        : tab === "Unread"
        ? c.unreadCount > 0
        : c.status === tab

    return matchSearch && matchTab
  })

  return (
    <div className="flex flex-col h-full border-r border-border bg-card">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-border space-y-3 shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Inbox</h2>
          <Badge variant="secondary" className="text-xs font-medium">
            {conversations.reduce((a, c) => a + c.unreadCount, 0)} baru
          </Badge>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari percakapan..."
            className="pl-8 h-8 text-xs bg-muted/50 border-0 focus-visible:ring-1"
          />
        </div>
        <div className="flex gap-1">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex-1 text-[11px] font-medium py-1 rounded-md transition-colors",
                tab === t
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <ScrollArea className="flex-1">
        <div className="py-1">
          {filtered.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-8">Tidak ada percakapan</p>
          )}
          {filtered.map((conv) => (
            <button
              key={conv.leadId}
              onClick={() => onSelect(conv.leadId)}
              className={cn(
                "w-full flex items-start gap-3 px-4 py-3 text-left transition-colors border-b border-border/50 last:border-0",
                activeId === conv.leadId
                  ? "bg-accent"
                  : "hover:bg-muted/50"
              )}
            >
              <div className="relative shrink-0 mt-0.5">
                <Avatar className="w-9 h-9">
                  <AvatarFallback className="text-xs font-semibold bg-primary/10 text-primary">
                    {conv.avatar}
                  </AvatarFallback>
                </Avatar>
                {conv.unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-[9px] text-primary-foreground font-bold flex items-center justify-center">
                    {conv.unreadCount}
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <ScoreDot score={conv.score} />
                    <span className={cn("text-xs truncate", conv.unreadCount > 0 ? "font-semibold text-foreground" : "font-medium text-foreground/80")}>
                      {conv.name}
                    </span>
                  </div>
                  <span className="text-[10px] text-muted-foreground shrink-0">{conv.lastMessageTime}</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate mb-0.5">{conv.company}</p>
                <p className={cn("text-[11px] truncate", conv.unreadCount > 0 ? "text-foreground font-medium" : "text-muted-foreground")}>
                  {conv.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
