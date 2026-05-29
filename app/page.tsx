"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { DashboardView } from "@/components/views/dashboard-view"
import { LeadsView } from "@/components/views/leads-view"
import { ConversationsView } from "@/components/views/conversations-view"
import { PlaceholderView } from "@/components/views/placeholder-view"
import { cn } from "@/lib/utils"

export default function Page() {
  const [activePage, setActivePage] = useState("dashboard")
  const [collapsed, setCollapsed] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("leadiq-dark")
    if (saved === "true") {
      document.documentElement.classList.add("dark")
      setIsDark(true)
    }
  }, [])

  function toggleDark() {
    const next = !isDark
    setIsDark(next)
    localStorage.setItem("leadiq-dark", String(next))
    if (next) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar isDark={isDark} onToggleDark={toggleDark} pageTitle={activePage} />

        <main className={activePage === "conversations" ? "flex-1 overflow-hidden p-6 h-full" : "flex-1 overflow-y-auto p-6"}>
          {activePage === "dashboard" && <DashboardView />}
          {activePage === "leads" && <LeadsView />}
          {activePage === "conversations" && <ConversationsView />}
          {activePage === "analytics" && <PlaceholderView title="Analytics" />}
          {activePage === "settings" && <PlaceholderView title="Settings" />}
        </main>
      </div>
    </div>
  )
}
