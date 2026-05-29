import { ACTIVITY_FEED } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Mail, Eye, FileText, Video, Link2, ArrowUpCircle } from "lucide-react"

const TYPE_ICONS: Record<string, React.ReactNode> = {
  whatsapp: <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />,
  email: <Mail className="w-3.5 h-3.5 text-blue-500" />,
  pageview: <Eye className="w-3.5 h-3.5 text-violet-500" />,
  document: <FileText className="w-3.5 h-3.5 text-amber-500" />,
  video: <Video className="w-3.5 h-3.5 text-pink-500" />,
  click: <Link2 className="w-3.5 h-3.5 text-teal-500" />,
  status: <ArrowUpCircle className="w-3.5 h-3.5 text-violet-500" />,
}

const TYPE_BG: Record<string, string> = {
  whatsapp: "bg-emerald-100 dark:bg-emerald-900/30",
  email: "bg-blue-100 dark:bg-blue-900/30",
  pageview: "bg-violet-100 dark:bg-violet-900/30",
  document: "bg-amber-100 dark:bg-amber-900/30",
  video: "bg-pink-100 dark:bg-pink-900/30",
  click: "bg-teal-100 dark:bg-teal-900/30",
  status: "bg-violet-100 dark:bg-violet-900/30",
}

export function ActivityFeed() {
  return (
    <Card className="border border-border shadow-sm flex flex-col h-full">
      <CardHeader className="pb-3 shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold text-foreground">Aktivitas Real-time</CardTitle>
          <span className="flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto p-0">
        <div className="divide-y divide-border">
          {ACTIVITY_FEED.map((item) => (
            <div key={item.id} className="flex items-start gap-3 px-4 py-3 hover:bg-muted/40 transition-colors">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${TYPE_BG[item.type]}`}>
                {TYPE_ICONS[item.type]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-foreground leading-relaxed">
                  <span className="font-semibold">{item.lead}</span>
                  {" "}
                  <span className="text-muted-foreground">{item.action}</span>
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
