import { bookAppointment } from "../controllers/validateAppointments.js";

describe("Reservar turnos médicos", () => {

    test("Debe reservar un turno exitosamente si el médico existe y está disponible", () => {
        const result = bookAppointment(
            "Andres",
            "2026-06-26T09:00:00" // viernes en rango del doctor
        );

        expect(result).toContain("El turno fue reservado con éxito");
    });

    test("Debe fallar si el médico no existe", () => {
        const result = bookAppointment(
            "DoctorInexistente",
            "2026-06-27T09:00:00"
        );

        expect(result).toContain("El médico no existe");
    });
    test("Debe fallar si el médico no existe", () => {
        const result = bookAppointment(
            "DoctorInexistente",
            "2026-06-27T09:00:00"
        );

        expect(result).toContain("El médico no existe");
    });
    test("Debe fallar si el médico no está disponible en ese horario", () => {
        const result = bookAppointment(
            "Andres",
            "2026-06-27T20:00:00" // fuera del horario
        );

        expect(result).toContain("El doctor no está disponible");
    });
    test("Debe evitar reservar un turno ya ocupado", () => {
        const date = "2026-06-24T16:30:00"; // ya existe en appointments
        const result = bookAppointment("Andres", date);
        expect(result).toContain("ya fue reservada");
    });
});