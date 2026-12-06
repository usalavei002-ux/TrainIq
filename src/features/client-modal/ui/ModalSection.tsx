import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type ModalSectionProps = {
  children: React.ReactNode
  title: string
  Icon: LucideIcon
  className?: string
}

export default function ModalSection({
  Icon,
  title,
  children,
  className,
}: ModalSectionProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col rounded-xl bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100 shadow-xl",
        className
      )}
    >
      <div className="grid grid-cols-[auto_1fr] items-center gap-3 p-3">
        <Icon size={20} />
        <span>{title}</span>
      </div>


        {children}

    </div>
  )
}