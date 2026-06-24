import { doctors } from "../services/doctors.js"
import { appointments } from "../services/appointments.js"

// Prueba de caja blanca.

// La siguiente función valida que el horario ingresado por el paciente esté dentro del rango
// horario de atención del médico y que ese turno esté disponible.
const bookAppointment = (doctorSelected, patientDateInput) => {
    // Se pasan como parámetros al médico seleccionado y el horario ingresado por el usuario.
    const date = new Date(patientDateInput)
    if (isNaN(date.getTime())) {
        return `
    -----------------------------
    -  Fecha inválida ingresada -
    -----------------------------
    `
    }
    // Validar horario de atención
    const dayOfWeek = date.getDay();
    const time = date.toTimeString().slice(0, 5);
    const doctor = doctors.find(p => p.firstName.toLowerCase() === doctorSelected.toLowerCase())
    if (!doctor) {
        return `
        -----------------------------
        -  El médico no existe.     -
        -----------------------------
        `
    }

    const isInSchedule = doctor.schedule.some(slot =>
        slot.dayOfWeek === dayOfWeek &&
        time >= slot.startTime &&
        time < slot.endTime
    );

    if (!isInSchedule) {
        return `
        --------------------------------
        - El doctor no está disponible -
        --------------------------------
        `
    }

    // Validar disponibilidad del turno
    const isBooked = appointments.some(appointment =>
        appointment.doctorRegistrationNumber === doctor.registrationNumber &&
        appointment.date.getTime() === date.getTime()
    )
    if (isBooked) {
        return `
        --------------------------------
        -  Esa fecha ya fue reservada  -
        --------------------------------
        `
    }

    appointments.push({
        doctorRegistrationNumber: doctor.registrationNumber,
        date
    })
    return `
    ++++++++++++++++++++++++++++++++++++++++
    +   El turno fue reservado con éxito.  +
    ++++++++++++++++++++++++++++++++++++++++
    `
}

export { bookAppointment }