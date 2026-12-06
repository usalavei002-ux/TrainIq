"use client"

import { UsersRound, Search } from "lucide-react"
import ClientCard from "./ClientCard"
import type { ClientSectionProps } from "./ClientSection.types"
import { Field } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"
import useClientsPagination from "@/src/features/clients-pagination/lib/useClientsPaginstion"
import Link from "next/link"
import ClientModal from "./client-modal/ClientModal"
import { ClientModalProvider } from "@/src/features/client-modal/model/ClientModalContext"

export default function ClientsSection({
    clients,
    coachId, 
    count,
}: ClientSectionProps) {

    const {
        search,
        handleSearch,
        clientCount,
        currentClients,
        page,
        handleNext,
        handlePrev,
        totalPages,
    } = useClientsPagination({
        clients,
        coachId,
        count,
    })

    return (
        <>
            <div className="flex items-center gap-3 bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100 px-4 py-3">
                <UsersRound />
                <span className="font-semibold">Clients</span>
            </div>

            <div className="flex gap-3 flex-col bg-white p-3">
                <div className="grid grid-cols-[1fr_auto_auto] items-end gap-4">
                    <Field>
                        <InputGroup className="border rounded px-1 py-2 gap-2">
                            <InputGroupAddon>
                                <Search />
                            </InputGroupAddon>
                            <InputGroupInput 
                                id="search"
                                value={search}
                                placeholder="Search clients by name..."
                                onChange={(e) => {handleSearch(e.target.value)}}
                            />
                        </InputGroup>
                    </Field>


                    <span className="self-center">Clients finded: {clientCount}</span>
                    <Link
                        href='/coach/clients'
                    >
                        <Button
                            variant='outline'
                            className='cursor-pointer'
                            >
                                Show all clients
                        </Button>    
                    </Link>

                </div>
                <ClientModalProvider>
                    <div className="grid h-[150px] grid-cols-3 gap-3 mx-auto w-full max-w-[90rem]">
                        {currentClients.map(client => (
                            <ClientCard
                                key={client.id}
                                id={client.id}
                                imageUrl={client.imageUrl}
                                firstName={client.firstName}
                                lastName={client.lastName}
                            />
                        ))}

                    </div>
                    
                    <ClientModal />
                </ClientModalProvider>

                <div className="flex justify-between gap-2 pt-3 mt-3 border-t">
                    <Button
                        variant='outline'
                        disabled={page === 1}
                        onClick={handlePrev}
                        className='w-[70px]'
                    >
                        Previous
                    </Button>

                    <span>
                        {page} / {totalPages }
                    </span>

                    <Button
                        variant='outline'
                        disabled={page === totalPages}
                        onClick={handleNext}
                        className='w-[70px]'
                    >
                        Next
                    </Button>


                </div>
            </div>
        </>
    )
}