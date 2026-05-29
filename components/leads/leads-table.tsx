"use client"

import { useState, useMemo } from "react"
import { LEADS, SALES_AGENTS, type Lead, type LeadStatus, type LeadSource } from "@/lib/data"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Plus,
  UserCheck,
  Tag,
  Send,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

interface LeadsTableProps {
  onLeadClick: (lead: Lead) => void
  onAddLead: () => void
}

function getScoreClass(score: number) {
  if (score >= 71) return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
  if (score >= 41) return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
  return "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
}

const STATUS_STYLES: Record<LeadStatus, string> = {
  Cold: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  Warm: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Hot: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  Qualified: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
  Closed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
}

const SOURCE_STYLES: Record<LeadSource, string> = {
  "Google Ads": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "Meta Ads": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  "Organic": "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
  "Referral": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  "TikTok Ads": "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
}

type SortKey = "name" | "score" | "lastContact"
type SortDir = "asc" | "desc"

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
}

const PAGE_SIZE = 8

export function LeadsTable({ onLeadClick, onAddLead }: LeadsTableProps) {
  const [search, setSearch] = useState("")
  const [sourceFilter, setSourceFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all")
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [sortKey, setSortKey] = useState<SortKey>("lastContact")
  const [sortDir, setSortDir] = useState<SortDir>("desc")
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let data = LEADS
    if (search) {
      const q = search.toLowerCase()
      data = data.filter(
        (l) => l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q) || l.phone.includes(q)
      )
    }
    if (sourceFilter !== "all") data = data.filter((l) => l.source === sourceFilter)
    if (statusFilter !== "all") data = data.filter((l) => l.status === statusFilter)
    if (assigneeFilter !== "all") data = data.filter((l) => l.assignedTo === assigneeFilter)

    data = [...data].sort((a, b) => {
      let cmp = 0
      if (sortKey === "name") cmp = a.name.localeCompare(b.name)
      else if (sortKey === "score") cmp = a.score - b.score
      else if (sortKey === "lastContact") cmp = new Date(a.lastContact).getTime() - new Date(b.lastContact).getTime()
      return sortDir === "asc" ? cmp : -cmp
    })
    return data
  }, [search, sourceFilter, statusFilter, assigneeFilter, sortKey, sortDir])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    else { setSortKey(key); setSortDir("asc") }
    setPage(1)
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown className="w-3 h-3 text-muted-foreground" />
    return sortDir === "asc"
      ? <ArrowUp className="w-3 h-3 text-primary" />
      : <ArrowDown className="w-3 h-3 text-primary" />
  }

  const allOnPageSelected = paged.length > 0 && paged.every((l) => selected.has(l.id))

  function toggleAll() {
    if (allOnPageSelected) {
      setSelected((prev) => { const s = new Set(prev); paged.forEach((l) => s.delete(l.id)); return s })
    } else {
      setSelected((prev) => { const s = new Set(prev); paged.forEach((l) => s.add(l.id)); return s })
    }
  }

  function toggleOne(id: string) {
    setSelected((prev) => { const s = new Set(prev); if (s.has(id)) s.delete(id); else s.add(id); return s })
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            placeholder="Cari nama, perusahaan, nomor..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            className="pl-9 h-8 text-sm"
          />
        </div>

        <Select value={sourceFilter} onValueChange={(v) => { setSourceFilter(v); setPage(1) }}>
          <SelectTrigger className="w-36 h-8 text-xs">
            <SelectValue placeholder="Sumber" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Sumber</SelectItem>
            {(["Google Ads", "Meta Ads", "Organic", "Referral", "TikTok Ads"] as LeadSource[]).map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1) }}>
          <SelectTrigger className="w-32 h-8 text-xs">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Status</SelectItem>
            {(["Cold", "Warm", "Hot", "Qualified", "Closed"] as LeadStatus[]).map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={assigneeFilter} onValueChange={(v) => { setAssigneeFilter(v); setPage(1) }}>
          <SelectTrigger className="w-36 h-8 text-xs">
            <SelectValue placeholder="Sales" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Sales</SelectItem>
            {SALES_AGENTS.map((a) => (
              <SelectItem key={a} value={a}>{a}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="ml-auto">
          <Button size="sm" onClick={onAddLead} className="h-8 gap-1.5 text-xs">
            <Plus className="w-3.5 h-3.5" />
            Tambah Lead
          </Button>
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-lg px-4 py-2.5 animate-in slide-in-from-top-1 duration-200">
          <span className="text-xs font-medium text-primary">{selected.size} lead dipilih</span>
          <div className="flex items-center gap-2 ml-auto">
            <Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs">
              <UserCheck className="w-3 h-3" /> Assign
            </Button>
            <Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs">
              <Tag className="w-3 h-3" /> Ubah Status
            </Button>
            <Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs">
              <Send className="w-3 h-3" /> Kirim Template
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setSelected(new Set())}
            >
              <X className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="w-10 pl-4">
                <Checkbox
                  checked={allOnPageSelected}
                  onCheckedChange={toggleAll}
                  aria-label="Pilih semua"
                />
              </TableHead>
              <TableHead>
                <button
                  onClick={() => toggleSort("name")}
                  className="flex items-center gap-1 text-xs font-semibold hover:text-primary transition-colors"
                >
                  Nama <SortIcon col="name" />
                </button>
              </TableHead>
              <TableHead className="text-xs font-semibold">Telepon</TableHead>
              <TableHead className="text-xs font-semibold">Sumber</TableHead>
              <TableHead>
                <button
                  onClick={() => toggleSort("score")}
                  className="flex items-center gap-1 text-xs font-semibold hover:text-primary transition-colors"
                >
                  Skor <SortIcon col="score" />
                </button>
              </TableHead>
              <TableHead className="text-xs font-semibold">Status</TableHead>
              <TableHead>
                <button
                  onClick={() => toggleSort("lastContact")}
                  className="flex items-center gap-1 text-xs font-semibold hover:text-primary transition-colors"
                >
                  Kontak Terakhir <SortIcon col="lastContact" />
                </button>
              </TableHead>
              <TableHead className="text-xs font-semibold">Ditugaskan</TableHead>
              <TableHead className="text-xs font-semibold text-right pr-4">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.map((lead) => (
              <TableRow
                key={lead.id}
                className={cn(
                  "cursor-pointer hover:bg-muted/30 transition-colors",
                  selected.has(lead.id) && "bg-primary/5"
                )}
                onClick={() => onLeadClick(lead)}
              >
                <TableCell className="pl-4" onClick={(e) => { e.stopPropagation(); toggleOne(lead.id) }}>
                  <Checkbox
                    checked={selected.has(lead.id)}
                    onCheckedChange={() => toggleOne(lead.id)}
                    aria-label={`Pilih ${lead.name}`}
                  />
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm font-medium text-foreground">{lead.name}</p>
                    <p className="text-[11px] text-muted-foreground">{lead.company}</p>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground font-mono text-xs">{lead.phone}</TableCell>
                <TableCell>
                  <span className={cn("text-[11px] font-medium px-2 py-0.5 rounded-full", SOURCE_STYLES[lead.source])}>
                    {lead.source}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full", getScoreClass(lead.score))}>
                    {lead.score}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={cn("text-[11px] font-medium px-2 py-0.5 rounded-full", STATUS_STYLES[lead.status])}>
                    {lead.status}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{formatDate(lead.lastContact)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-[9px] font-bold text-primary">{lead.assignedTo.split(" ").map((n) => n[0]).join("").slice(0, 2)}</span>
                    </div>
                    <span className="text-xs text-foreground">{lead.assignedTo.split(" ")[0]}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right pr-4" onClick={(e) => e.stopPropagation()}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs text-primary hover:text-primary"
                    onClick={() => onLeadClick(lead)}
                  >
                    Detail
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {paged.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} className="h-32 text-center">
                  <p className="text-sm text-muted-foreground">Tidak ada lead ditemukan</p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Menampilkan {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} dari {filtered.length} lead</span>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Button
              key={p}
              variant={p === page ? "default" : "outline"}
              size="sm"
              className="h-7 w-7 text-xs p-0"
              onClick={() => setPage(p)}
            >
              {p}
            </Button>
          ))}
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
