'use client'

import ClientList from "./client-section/ClientList"
import CalendarForCoach from "@/src/widgets/coach-calendar/FullCalendar"
import ClientOverview from "@/src/widgets/coach-calendar/clients-overview/ClientOverview"
import { ClientQueryResult } from "@/src/entities/coach-clients/api/clients.repo.types"
import {isSameDay} from 'date-fns'
import { useMemo, useState } from "react"
import SheduleWorkoutModal, { OnCreateAppointmentProps } from "@/src/widgets/coach-calendar/SheduleWorkoutModal"
import { useClients } from "./model/ClientProvider"
import createCoachAppointmentAction from "./calendar-section/action/createCoachAppointment.action"
import { Appointment } from "@/src/entities/appointments/types/types"
import type { RescheduledAppointmentActionProps } from "@/src/features/reschedule-appointment/action/rescheduleAppointmentAction"
import rescheduleAppointmentAction from "@/src/features/reschedule-appointment/action/rescheduleAppointmentAction"
import formatDate from "@/src/features/reschedule-appointment/lib/formatDate"
import WorkoutInfoModal from "@/src/widgets/coach-calendar/ui/WorkoutInfoModal"
import buildReservedSlots from "@/src/features/manual-revervation-slots/lib/buildReservedSlots"
import reservSlotAction from "@/src/features/reserv-slot/action/reserveSlot.action"
import type { Request } from "@/src/entities/appointments-requests/types/appointments-request,repo-types"
import aproveAppointmentAction from "@/src/features/aprove-apointment/action/aprove-appointment.action"
import { deleteAppointmentRequestById } from "@/src/entities/appointments-requests/model/appointments-requests.repo"
import declineAppointmentAction from "@/src/features/decline-appointment/action/decline-appoinmet"
import RescheduleAppoinmentModal from "@/src/features/reshedule-appoinment/ui/ResheduleAppoinmentModal"
import PlaneAppointmentModal from "../calendar/modal/PlaneAppointmentModal"
import requestAppointmentAction from "@/src/features/request-appointment/action/requestAppointmentAction"
import buildFreeSlots from "@/src/features/manual-revervation-slots/buildFreeSlots"

export type CoachCalendarPageProps = {
    clients: ClientQueryResult
    appointments: Appointment[],
    slots: ManualReservation[],
    requests: Request[],
}

export enum ModalType {
    None = 'none',
    WorkoutInfo = 'workoutInfo',
    ScheduleWorkout = 'scheduleWorkout',
    ResheduleAppoinment = 'rescheduleAppointment'
}

export type ManualReservation = {
    id: string
    start: Date
    end: Date
}

export type SelectedRange = {
    start: Date
    end: Date
} | null

export default function CoachCalendarPage({clients, appointments, slots, requests}: CoachCalendarPageProps) {

    const [workoutSessions, setWorkoutSessions]=useState<Appointment[]>(appointments)
    const [requestsAppointments, setRequestsAppointments] = useState<Request[]>(requests)
    const [selectedRequest, setSelectedRequest] = useState<Request>()
    const [selectedDate, setSelectedDate] = useState<Date>(new Date())
    

    const {selectedClient} = useClients()

    const [selectedRange, setSelectedRange] = useState<SelectedRange>(null)

    const [manualReservations, setManualReservations] = useState<ManualReservation[]>([])

    async function handleSelectManualReservation() {
        if (!selectedRange) return
    
        const slot = await reservSlotAction({
            start: selectedRange.start,
            end: selectedRange.end,
        })
        
        if (!slot) return
        
        setManualReservations(prev => [...prev, slot])
    }

    function handleRemoveManualReservation() {
        if (!selectedRange) return
    
        setManualReservations(prev =>
            prev.flatMap(reservation => {
    
                const overlaps =
                    reservation.start < selectedRange.end &&
                    reservation.end > selectedRange.start
    
                if (!overlaps) {
                    return [reservation]
                }
    
                const result: ManualReservation[] = []

                if (reservation.start < selectedRange.start) {
                    result.push({
                        id: crypto.randomUUID(),
                        start: reservation.start,
                        end: selectedRange.start,
                    })
                }

                if (reservation.end > selectedRange.end) {
                    result.push({
                        id: crypto.randomUUID(),
                        start: selectedRange.end,
                        end: reservation.end,
                    })
                }

                return result
            })
        )
    }

    async function aproveAppointmentHandler(request: Request) {
    
        const newAppointment = await aproveAppointmentAction(request.id, request.athleteFirstname)
    
        setRequestsAppointments(prev => {
            return prev.filter(r => r.id !== request.id)
        })
    
        setWorkoutSessions(prev => [...prev, newAppointment])
    }


    const reservedSlots = useMemo(
        () => buildReservedSlots(workoutSessions, manualReservations, slots),
        [workoutSessions, manualReservations, slots]
    )

    const workStart = new Date(selectedDate);
    workStart.setHours(6, 0, 0, 0);

    const workEnd = new Date(selectedDate);
    workEnd.setHours(23, 0, 0, 0);


const freeSlots = useMemo(
    () => buildFreeSlots(reservedSlots, workStart, workEnd),
    [reservedSlots, workStart, workEnd]
)


    const hasReservedOverlap = useMemo(() => {
        if (!selectedRange) return false;
    
        return reservedSlots.some(
            (slot) =>
                selectedRange.start < slot.end &&
                selectedRange.end > slot.start
        );
    }, [selectedRange, reservedSlots]);

    const [modal, setModal] = useState<ModalType>(ModalType.None)
    const [sheduledDate, setSheduledDate] = useState<Date>(new Date())

    function handleOpenWorkoutModal() {
        if (!selectedClient){
            alert("Choose the client first")
            return 
        }
        setModal(ModalType.ScheduleWorkout)
    }

    function handleCloseWorkoutModal() {
        setModal(ModalType.None)
    }

    function handleOpenEventClickModal() {
        setModal(ModalType.WorkoutInfo)
    }

    async function handleCreateAppointment({date, athleteId, duration}: OnCreateAppointmentProps) {
        const durationMinutes = Number(duration)

        const endAt = new Date(date)
        endAt.setMinutes(endAt.getMinutes() + durationMinutes)
        const data = {
            athleteId,
            startAt: date,
            endAt,
            duration,
        }
            const result = await createCoachAppointmentAction({
                data
            })
            setWorkoutSessions((prev) => [
                ...prev,
                result,
            ])
    }

    async function handleRescheduleAppointment({
        appointmentId,
        athleteName
    }:RescheduledAppointmentActionProps) {
        const rescheduledAppointment = await rescheduleAppointmentAction({appointmentId, athleteName})
        
        setWorkoutSessions(prev =>
            prev.map(appointment =>
                appointment.id === appointmentId
                    ? {
                        ...appointment,
                        start: rescheduledAppointment.start.toISOString(),
                        end: rescheduledAppointment.end.toISOString(),
                    }
                    : appointment
            )
        )
    }

    async function handleDeclineAppointment(requestId: string) {
        await declineAppointmentAction(requestId)
        setRequestsAppointments(prev => {
            return prev.filter(r => r.id !== requestId)
        })
    }

    async function requestAppointmentHandler(date: Date, duration: string,) {
        await requestAppointmentAction(date, duration)

        setModal(ModalType.None)
      }

    function handleOpenRescheduleRequestModal( type: ModalType, req: Request ) {
        setModal(type)
        setSelectedRequest(req)
    }

    async function handleRescheduleRequest(date: Date, duration: number, athleteId: string, requestId: string) {
        const endAt = new Date(date)
        endAt.setMinutes(endAt.getMinutes() + duration)

        const data = {
            athleteId,
            startAt: date,
            endAt,
            duration: String(duration),
        }
        
        const newAppointment =  await createCoachAppointmentAction({data, requestId})

        setRequestsAppointments(prev => {
            return prev.filter(r => r.id !== requestId)
        })
        setWorkoutSessions(prev => [...prev, newAppointment])
        setModal(ModalType.None)
    }

    

    const dayAppointments = appointments.filter((appointment) =>
        isSameDay(new Date(appointment.start), selectedDate)
    );

    //почему не работает??
    

    return (
        <div className="h-full grid grid-cols-4 gap-6">
            <div className="col-span-1 min-h-0">
                <ClientList initialResult={clients}/>
            </div>
            <div className="col-span-3 min-h-0 grid grid-rows-[2fr_1fr] gap-6">
                <div className="min-h-0">
                    <CalendarForCoach 
                        onOpenModal={handleOpenWorkoutModal} 
                        setDate={setSheduledDate} 
                        appointments={workoutSessions} 
                        rescheduleAppointment={handleRescheduleAppointment} 
                        openWorkoutInfo={handleOpenEventClickModal} 
                        reservedSlots={reservedSlots} 
                        setSelectedRange={setSelectedRange}
                        setSelectedDate={setSelectedDate}
                    />
                        
                </div>

                <div className="min-h-0">
                    <ClientOverview 
                        handleReserv={handleSelectManualReservation} 
                        handleUnreserv={handleRemoveManualReservation} 
                        requests={requestsAppointments} 
                        aproveRequest={aproveAppointmentHandler}
                        declineAppoinmetn={handleDeclineAppointment}
                        rescheduleAppoiment={handleOpenRescheduleRequestModal}
                        selectedRange={selectedRange}
                        hasReservedOverlap={hasReservedOverlap}
                        selectedDate={selectedDate}
                        dayAppointments={dayAppointments}
                        freeSlots={freeSlots}
                    />
                </div>
            </div>
            {modal === ModalType.ScheduleWorkout && selectedClient && <SheduleWorkoutModal date={sheduledDate ?? new Date()} onCloseModal={handleCloseWorkoutModal} client={selectedClient} onCreateAppointment={handleCreateAppointment}/>}
            {modal === ModalType.WorkoutInfo && <WorkoutInfoModal />}
            {modal === ModalType.ResheduleAppoinment && <RescheduleAppoinmentModal onCloseModal={handleCloseWorkoutModal} req={selectedRequest ?? null} confirmEditHandler={handleRescheduleRequest}/>}
        </div>
    )   
}