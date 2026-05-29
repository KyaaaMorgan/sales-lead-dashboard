"use client"

import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SALES_AGENTS } from "@/lib/data"
import { UserPlus } from "lucide-react"

interface AddLeadSheetProps {
  open: boolean
  onClose: () => void
}

export function AddLeadSheet({ open, onClose }: AddLeadSheetProps) {
  const [form, setForm] = useState({
    name: "", company: "", phone: "", email: "",
    source: "", product: "", assignedTo: "",
  })

  function handleChange(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Would connect to backend in real app
    onClose()
  }

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0 gap-0">
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-primary" />
            </div>
            <div>
              <SheetTitle className="text-base font-bold">Tambah Lead Baru</SheetTitle>
              <SheetDescription className="text-xs">Isi informasi dasar lead untuk memulai pipeline.</SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="name" className="text-xs font-medium">Nama Lengkap <span className="text-rose-500">*</span></Label>
              <Input
                id="name"
                placeholder="Budi Santoso"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                required
                className="h-9 text-sm"
              />
            </div>

            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="company" className="text-xs font-medium">Perusahaan</Label>
              <Input
                id="company"
                placeholder="PT Maju Jaya"
                value={form.company}
                onChange={(e) => handleChange("company", e.target.value)}
                className="h-9 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone" className="text-xs font-medium">Nomor WhatsApp <span className="text-rose-500">*</span></Label>
              <Input
                id="phone"
                placeholder="0812-xxxx-xxxx"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                required
                className="h-9 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="email@perusahaan.com"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="h-9 text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Sumber Lead <span className="text-rose-500">*</span></Label>
            <Select value={form.source} onValueChange={(v) => handleChange("source", v)} required>
              <SelectTrigger className="h-9 text-sm">
                <SelectValue placeholder="Pilih sumber..." />
              </SelectTrigger>
              <SelectContent>
                {["Google Ads", "Meta Ads", "Organic", "Referral", "TikTok Ads"].map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Produk yang Diminati</Label>
            <Select value={form.product} onValueChange={(v) => handleChange("product", v)}>
              <SelectTrigger className="h-9 text-sm">
                <SelectValue placeholder="Pilih produk..." />
              </SelectTrigger>
              <SelectContent>
                {["ERP Manufaktur", "ERP Enterprise", "CRM Toko", "HRD System", "Akuntansi Cloud"].map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Ditugaskan ke Sales</Label>
            <Select value={form.assignedTo} onValueChange={(v) => handleChange("assignedTo", v)}>
              <SelectTrigger className="h-9 text-sm">
                <SelectValue placeholder="Pilih sales..." />
              </SelectTrigger>
              <SelectContent>
                {SALES_AGENTS.map((a) => (
                  <SelectItem key={a} value={a}>{a}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </form>

        <div className="px-6 py-4 border-t border-border bg-muted/30 flex gap-3 shrink-0">
          <Button variant="outline" className="flex-1 h-9 text-sm" onClick={onClose} type="button">
            Batal
          </Button>
          <Button className="flex-1 h-9 text-sm gap-2" onClick={handleSubmit}>
            <UserPlus className="w-4 h-4" />
            Simpan Lead
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
