"use client"

import { useState } from "react"
import { LeadsTable } from "@/components/leads/leads-table"
import { LeadDetailSheet } from "@/components/leads/lead-detail-sheet"
import { AddLeadSheet } from "@/components/leads/add-lead-sheet"
import { type Lead } from "@/lib/data"

export function LeadsView() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [showAdd, setShowAdd] = useState(false)

  return (
    <>
      <LeadsTable
        onLeadClick={setSelectedLead}
        onAddLead={() => setShowAdd(true)}
      />

      <LeadDetailSheet
        lead={selectedLead}
        open={!!selectedLead}
        onClose={() => setSelectedLead(null)}
      />

      <AddLeadSheet
        open={showAdd}
        onClose={() => setShowAdd(false)}
      />
    </>
  )
}
