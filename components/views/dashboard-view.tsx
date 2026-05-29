"use client"

import { useState } from "react"
import { StatCards } from "@/components/dashboard/stat-cards"
import { KanbanBoard } from "@/components/dashboard/kanban-board"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { LeadDetailSheet } from "@/components/leads/lead-detail-sheet"
import { type Lead } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function DashboardView() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  return (
    <>
      <div className="flex flex-col gap-6">
        {/* Stat cards */}
        <StatCards />

        {/* Main content: kanban + activity */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6">
          {/* Kanban */}
          <Card className="border border-border shadow-sm min-w-0">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold text-foreground">Pipeline Leads</CardTitle>
                <span className="text-xs text-muted-foreground">Klik kartu untuk detail</span>
              </div>
            </CardHeader>
            <CardContent className="overflow-x-auto pb-2">
              <KanbanBoard onLeadClick={setSelectedLead} />
            </CardContent>
          </Card>

          {/* Activity feed */}
          <div className="h-[480px] xl:h-auto">
            <ActivityFeed />
          </div>
        </div>
      </div>

      <LeadDetailSheet
        lead={selectedLead}
        open={!!selectedLead}
        onClose={() => setSelectedLead(null)}
      />
    </>
  )
}
