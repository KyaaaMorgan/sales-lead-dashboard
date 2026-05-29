"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Bot,
  User,
  CheckCheck,
  Check,
  Sparkles,
  Paperclip,
  Smile,
  Send,
  UserCircle,
  UserPlus,
  CheckCircle2,
  ChevronUp,
} from "lucide-react"
import type { Conversation, ChatMessage } from "@/lib/conversations-data"
import { AI_SUGGESTED_REPLIES } from "@/lib/conversations-data"

function statusColor(status: string) {
  if (status === "Hot") return "bg-[oklch(0.58_0.22_27)]/15 text-[oklch(0.52_0.22_27)] border-[oklch(0.58_0.22_27)]/30"
  if (status === "Warm") return "bg-[oklch(0.72_0.18_55)]/15 text-[oklch(0.58_0.16_55)] border-[oklch(0.72_0.18_55)]/30"
  if (status === "Qualified") return "bg-[oklch(0.64_0.18_162)]/15 text-[oklch(0.46_0.16_162)] border-[oklch(0.64_0.18_162)]/30"
  return "bg-muted text-muted-foreground border-border"
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80
      ? "bg-[oklch(0.64_0.18_162)]/15 text-[oklch(0.46_0.16_162)] border-[oklch(0.64_0.18_162)]/30"
      : score >= 50
      ? "bg-[oklch(0.72_0.18_55)]/15 text-[oklch(0.58_0.16_55)] border-[oklch(0.72_0.18_55)]/30"
      : "bg-[oklch(0.58_0.22_27)]/15 text-[oklch(0.52_0.22_27)] border-[oklch(0.58_0.22_27)]/30"
  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border", color)}>
      Score {score}
    </span>
  )
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isOutgoing = msg.sender !== "lead"
  const isAI = msg.sender === "ai"

  return (
    <div className={cn("flex gap-2 max-w-[80%]", isOutgoing ? "ml-auto flex-row-reverse" : "mr-auto")}>
      {/* Avatar */}
      <div className="shrink-0 mt-auto mb-1">
        {isAI ? (
          <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center">
            <Bot className="w-3.5 h-3.5 text-primary" />
          </div>
        ) : isOutgoing ? (
          <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        ) : (
          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-[9px] font-bold text-primary">L</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-0.5">
        {/* Sender label */}
        {isOutgoing && msg.agentName && (
          <p className={cn("text-[10px] text-muted-foreground", isAI ? "text-primary/70" : "", isOutgoing ? "text-right" : "text-left")}>
            {isAI && <span className="inline-flex items-center gap-0.5"><Bot className="w-2.5 h-2.5" /> AI</span>}
            {!isAI && msg.agentName}
          </p>
        )}

        {/* Bubble */}
        <div
          className={cn(
            "px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed",
            isAI
              ? "bg-primary/10 text-foreground rounded-tl-sm border border-primary/20"
              : isOutgoing
              ? "bg-primary text-primary-foreground rounded-tr-sm"
              : "bg-card text-foreground rounded-tl-sm border border-border shadow-sm"
          )}
        >
          {isAI && (
            <div className="flex items-center gap-1 mb-1.5">
              <Bot className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-semibold text-primary">AI Automated</span>
            </div>
          )}
          <p className="text-[13px]">{msg.text}</p>
        </div>

        {/* Timestamp + receipt */}
        <div className={cn("flex items-center gap-1", isOutgoing ? "justify-end" : "justify-start")}>
          <span className="text-[10px] text-muted-foreground">{msg.timestamp}</span>
          {isOutgoing && (
            msg.read
              ? <CheckCheck className="w-3 h-3 text-primary" />
              : <Check className="w-3 h-3 text-muted-foreground" />
          )}
        </div>
      </div>
    </div>
  )
}

interface Props {
  conversation: Conversation
}

export function ChatView({ conversation }: Props) {
  const [inputValue, setInputValue] = useState("")
  const [aiPopoverOpen, setAiPopoverOpen] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [conversation.leadId])

  function handleSelectSuggestion(text: string) {
    setInputValue(text)
    setAiPopoverOpen(false)
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-card shrink-0">
        <div className="flex items-center gap-3">
          <Avatar className="w-9 h-9">
            <AvatarFallback className="text-xs font-semibold bg-primary/10 text-primary">
              {conversation.avatar}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">{conversation.name}</span>
              <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full border", statusColor(conversation.status))}>
                {conversation.status}
              </span>
              <ScoreBadge score={conversation.score} />
            </div>
            <p className="text-xs text-muted-foreground">{conversation.company} · {conversation.assignedTo}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                  <UserCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Profil</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Lihat Profil Lead</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                  <UserPlus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Assign</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Assign ke Agen</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Selesai</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Tandai Selesai</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 px-5 py-4">
        <div className="space-y-4">
          {conversation.messages.map((msg) => (
            <MessageBubble key={msg.id} msg={msg} />
          ))}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      <Separator />

      {/* Input area */}
      <div className="px-4 py-3 bg-card shrink-0 space-y-2">
        {/* AI Reply Suggestions Popover */}
        <Popover open={aiPopoverOpen} onOpenChange={setAiPopoverOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-7 gap-1.5 text-xs border-primary/40 text-primary hover:bg-primary/10 hover:text-primary"
            >
              <Sparkles className="w-3 h-3" />
              AI Reply
              <ChevronUp className="w-3 h-3" />
            </Button>
          </PopoverTrigger>
          <PopoverContent side="top" align="start" className="w-[420px] p-0">
            <div className="px-3 py-2 border-b border-border">
              <div className="flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold text-foreground">Saran Balasan AI</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">Pilih salah satu atau edit sebelum kirim</p>
            </div>
            <div className="p-2 space-y-1.5">
              {AI_SUGGESTED_REPLIES.map((reply, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectSuggestion(reply)}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-[12px] text-foreground leading-relaxed bg-muted/60 hover:bg-primary/10 hover:text-primary transition-colors border border-transparent hover:border-primary/20"
                >
                  {reply}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex items-end gap-2">
          <div className="flex-1 flex items-end gap-1 bg-muted/50 border border-border rounded-xl px-3 py-2">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ketik pesan..."
              rows={1}
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground resize-none outline-none leading-relaxed max-h-32 min-h-[24px]"
              style={{ height: "auto" }}
              onInput={(e) => {
                const t = e.currentTarget
                t.style.height = "auto"
                t.style.height = t.scrollHeight + "px"
              }}
            />
            <div className="flex items-center gap-1 pb-0.5 shrink-0">
              <button className="text-muted-foreground hover:text-foreground p-1 rounded">
                <Smile className="w-4 h-4" />
              </button>
              <button className="text-muted-foreground hover:text-foreground p-1 rounded">
                <Paperclip className="w-4 h-4" />
              </button>
            </div>
          </div>
          <Button
            size="icon"
            className="w-9 h-9 rounded-xl shrink-0"
            disabled={!inputValue.trim()}
            onClick={() => setInputValue("")}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
