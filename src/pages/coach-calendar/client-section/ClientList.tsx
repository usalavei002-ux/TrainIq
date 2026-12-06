'use client'

import { useClients } from "../model/ClientProvider"
import { Users } from "lucide-react"
import type { ClientQueryResult } from "@/src/entities/coach-clients/api/clients.repo.types"
import ClientSearchInput from "@/src/features/search-clients/ui/ClientSearchInput"
import ClientListCard from "./ClientListCard"
import { useRef} from "react"
import useInfiniteScroll from "@/src/shared/lib/hooks/useInfiniteScroll"
import useClientListData from "./lib/hooks/useClientListData"
import useClientDraggable from "./lib/hooks/useClientDraggable"


export type ClientListProps = {
    initialResult: ClientQueryResult
}

export default function ClientList({ initialResult }: ClientListProps) {
    const { selectedClientId, setSelectedClient, selectedClient } = useClients()
    console.log('1', selectedClient)

    const containerRef = useRef<HTMLDivElement | null>(null)
    const observerRef = useRef<HTMLDivElement | null>(null)

    const {
        hasMore,
        isLoading,
        loadMore,
        totalCount,
        setSearch,
        clientList,
        search,
    } = useClientListData(initialResult)

    useInfiniteScroll({
        hasMore,
        isLoading,
        onLoad: loadMore,
        containerRef,
        observerRef,
    })

    useClientDraggable(containerRef, selectedClient?.id)

    return (
        <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="border-b p-4">
                <div className="mb-4 flex items-center gap-3">
                    <Users className="size-4 text-primary" />

                    <div className="flex flex-col">
                        <span className="text-sm font-semibold tracking-tight">
                            Clients
                        </span>

                        <span className="text-xs text-muted-foreground">
                            {totalCount} clients
                        </span>
                    </div>
                </div>

                <ClientSearchInput
                    search={search}
                    setSearch={setSearch}
                />
            </div>

            <div
                ref={containerRef}
                className="min-h-0 flex-1 overflow-y-auto p-2"
            >
                {clientList.map(client => (
                    <div
                        key={client.id}
                        className={`client-item ${
                            client.id === selectedClient?.id
                                ? "hover:cursor-grab"
                                : ""
                        }`}
                        data-client-id={client.id}
                    >
                        <ClientListCard
                            isSelected={selectedClient?.id === client.id}
                            client={client}
                            onClick={() => setSelectedClient(client)}
                        />
                    </div>
                ))}

                <div
                    ref={observerRef}
                    className="h-4"
                />

                {isLoading && (
                    <div className="py-3 text-center text-sm text-muted-foreground">
                        Loading clients...
                    </div>
                )}

                {!hasMore && clientList.length > 0 && (
                    <div className="py-3 text-center text-xs text-muted-foreground">
                        All clients loaded
                    </div>
                )}

                {!isLoading && clientList.length === 0 && (
                    <div className="py-6 text-center text-sm text-muted-foreground">
                        No clients found
                    </div>
                )}
            </div>
        </div>
    )
}
