"use client"

import { useRef } from "react"

import "temporal-polyfill/global"
import FullCalendar, { CalendarRef, EventClickInfo, ViewApi } from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/react/daygrid"
import timeGridPlugin from "@fullcalendar/react/timegrid"
import classicThemePlugin from "@fullcalendar/react/themes/classic"
import interactionPlugin from '@fullcalendar/react/interaction'
import { EventDropInfo } from "@fullcalendar/react"

import "@fullcalendar/react/skeleton.css"
import "@fullcalendar/react/themes/classic/theme.css"
import "@fullcalendar/react/themes/classic/palette.css"
import CalendarEventContent from "@/src/pages/coach-calendar/calendar-section/ui/CalendarEventContent"
import { Appointment } from "@/src/entities/appointments/types/types"
import { RescheduledAppointmentActionProps } from "@/src/features/reschedule-appointment/action/rescheduleAppointmentAction"
import formatDate from "@/src/features/reschedule-appointment/lib/formatDate"
import { ReservedSlot } from "@/src/features/manual-revervation-slots/lib/buildReservedSlots"

export type CalendarForCoachProps = {
  onOpenModal: () => void,
  setDate: (date: Date) => void
  appointments: Appointment[],
  rescheduleAppointment: ({
    id,
    start,
    end,
}:RescheduledAppointmentActionProps) => Promise<void>,
openWorkoutInfo: () => void,
reservedSlots: ReservedSlot[],
setSelectedRange: ({start, end}: {start: Date, end: Date}) => void
setSelectedDate: React.Dispatch<React.SetStateAction<Date>>,
}

export default function CalendarForCoach({onOpenModal, setDate, appointments, rescheduleAppointment, openWorkoutInfo, reservedSlots, setSelectedRange, setSelectedDate}: CalendarForCoachProps) {

    const calendarRef = useRef<CalendarRef>(null)

    function goToDay(view: ViewApi, day: Date) {
        setSelectedDate(day)
        if (!calendarRef.current) return
        const calendarApi = calendarRef.current.getApi()

        setDate(day)

        if (view.type === 'timeGridWeek') {
            onOpenModal()
        }

        if (view.type === 'dayGridMonth') {
            calendarApi.changeView('timeGridWeek')
            calendarApi.gotoDate(day)
        }
    }

    function clientDrop(view: string, date: Date){
        if (!calendarRef.current) return
        const calendarApi = calendarRef.current.getApi()
        setDate(date)

        if (view === 'timeGridWeek') {
        onOpenModal()
        }

        if (view === 'dayGridMonth') {
        calendarApi.changeView('timeGridWeek')
        calendarApi.gotoDate(date)
        }

    }

    async function handleEventDrop(info: EventDropInfo) {
        const event = info.event
    
        if (!event.start || !event.end) {
            info.revert()
            return
        }
    
        try {
            await rescheduleAppointment({
                id: event.id,
                start: event.start,
                end: event.end,
                workoutDate: formatDate(event.start),
            })
        } catch (error) {
            console.error(error)
            info.revert()
        }
    }

    return (
        <FullCalendar
        droppable={true}
        editable={true}
        drop={(info) => clientDrop(info.view.type, info.date)}
        backgroundEventColor="red"
        eventSources={[
            {
                events: appointments,
            },
            {
                events: reservedSlots.map(slot => ({
                    id: `reserved-${slot.id}`,
                    start: slot.start,
                    end: slot.end,
                    display: 'background',
                })),
            },
        ]}
        ref={calendarRef}
        slotDuration={'00:15:00'}
        slotHeaderInterval={'00:15:00'}
        slotHeaderFormat={{
            hour:"2-digit",
            minute:'2-digit',
            hour12: false,
        }}
        slotMinTime="06:00:00"
        slotMaxTime="23:00:00"
        firstDay={1}
        dateClick={(info) => goToDay(info.view, info.date)}
        plugins={[dayGridPlugin, timeGridPlugin, classicThemePlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek",
        }}
        height="100%"
        dayMaxEvents={0}
        eventContent={(eventInfo) => <CalendarEventContent info={eventInfo}/>}
        moreLinkContent={() => (
            <span className="text-xs font-medium text-indigo-600">
                Workouts day
            </span>
        )}
        moreLinkClass='calendar-more-link'
        eventOverlap={false}
        eventClick={(info) => openWorkoutInfo()}
        eventDrop={(info) => handleEventDrop(info)}
        selectable={true}
        select={(info) => {
            setSelectedRange({
                start: info.start,
                end: info.end,
            })
        }}
        />
    )
}