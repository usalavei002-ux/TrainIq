import { CoachClient } from "@/src/entities/coach-clients/api/clients.repo.types"
import { ChevronRight } from "lucide-react"
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"

export type ClientListCardProps = {
    isSelected: boolean,
    client: CoachClient
    onClick: () => void
    // className: string,
}

export default function ClientListCard({
    isSelected,
    client,
    onClick,
    // className
}: ClientListCardProps) {

    return (
        <button
            type="button"
            onClick={() => onClick()}
            className={`
                group flex w-full items-center gap-3
                rounded-xl p-2.5
                text-left
                transition-all duration-150

                ${
                    isSelected
                        ? `
                            bg-primary
                            text-primary-foreground
                            shadow-sm
                        `
                        : `
                            hover:bg-muted
                        `
                }
            `}
        >

            <Avatar className="size-[48px]">
                <AvatarImage
                    src={client.imageUrl ?? undefined}
                    alt={client.firstName}
                />

                <AvatarFallback className="flex items-center justify-center">
                    {client.firstName.charAt(0).toUpperCase()}
                </AvatarFallback>
            </Avatar>


            <div className="min-w-0 flex-1">
                <p
                    className={`
                        truncate text-sm font-medium
                        ${
                            isSelected
                                ? "text-primary-foreground"
                                : "text-foreground"
                        }
                    `}
                >
                    {client.firstName} {client.lastName}
                </p>
            </div>

            <ChevronRight
                className={`
                    size-4 shrink-0
                    transition-all
                    ${
                        isSelected
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-50"
                    }
                `}
            />
        </button>
    )
}