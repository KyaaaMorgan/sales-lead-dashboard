"use client"

import { useState } from "react"
import { ConversationList } from "@/components/conversations/conversation-list"
import { ChatView } from "@/components/conversations/chat-view"
import { LeadContextPanel } from "@/components/conversations/lead-context-panel"
import { CONVERSATIONS } from "@/lib/conversations-data"

export function ConversationsView() {
  const [activeId, setActiveId] = useState(CONVERSATIONS[0].leadId)

  const activeConversation = CONVERSATIONS.find((c) => c.leadId === activeId) ?? CONVERSATIONS[0]

  return (
    <div className="flex h-full overflow-hidden -m-6">
      {/* Left: Conversation List — fixed 300px */}
      <div className="w-[300px] shrink-0 flex flex-col overflow-hidden">
        <ConversationList
          conversations={CONVERSATIONS}
          activeId={activeId}
          onSelect={setActiveId}
        />
      </div>

      {/* Center: Chat View — fills remaining space */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <ChatView conversation={activeConversation} />
      </div>

      {/* Right: Lead Context — fixed 272px, hidden on small screens */}
      <div className="hidden lg:flex w-[272px] shrink-0 flex-col overflow-hidden">
        <LeadContextPanel conversation={activeConversation} />
      </div>
    </div>
  )
}
