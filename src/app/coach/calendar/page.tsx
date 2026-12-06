import getCurrentUser from "@/src/entities/user/api/getCurrentUser";
import ClientsProvider from "@/src/pages/coach-calendar/model/ClientProvider";
import CoachCalendarPage from "@/src/pages/coach-calendar/CoachCalendarPage";
import getClients from "@/src/features/coach-calendar/client-selection/action/getClients";
import { getAppointmentsById } from "@/src/entities/appointments/api/appointments.server.repo";
import { getReservedSlotsById } from "@/src/entities/reserved-slots/api/reserverSlots.repo";
import { getRequestsByCoachId } from "@/src/entities/appointments-requests/model/appointments-requests.repo";

export default async function CoachCalendar() {
    const user = await getCurrentUser()
    const clients = await getClients(user.id)
    const appointemnts = await getAppointmentsById(user.id)
    const slots = await getReservedSlotsById(user.id)
    const requests = await getRequestsByCoachId(user.id)
    
    return (
        <div className="h-screen page-bg overflow-hidden">
            <div className="h-full p-6">
                <ClientsProvider>
                    <CoachCalendarPage clients={clients} appointments={appointemnts ?? []} slots={slots} requests={requests}/>
                </ClientsProvider>
            </div>
        </div>
    )
}