export type Appointment = {
    id: string,
    title: string,
    start: string
    end: string
    extendedProps: {
        firstName: string,
        lastName: string,
        duration: string,
        workoutId: string,
        status: string,
        workoutTitle: string,
    }
}

