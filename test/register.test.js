import { register } from "../controllers/registerPatients.js";
import { patients } from "../services/patients.js";

describe("Registro de pacientes", () => {

    test("Debe registrar un nuevo paciente correctamente", () => {

        const initialLength = patients.length;

        const newPatient = {
            firstName: "Test",
            lastName: "User",
            insurance: "Test Insurance",
            email: "test.user@gmail.com",
            phone: "555-000-1111",
            idNumber: "99999999"
        };

        const result = register(newPatient);

        expect(result).toContain("El nuevo paciente se registró con éxito");
        expect(result).toContain("Test");

        expect(patients.length).toBe(initialLength + 1);
    });
    test("No debe registrar un paciente con email o DNI ya existente", () => {

        const existing = patients[0];

        const result = register({
            firstName: "Otro",
            lastName: "Usuario",
            insurance: "Aetna",
            email: existing.email,
            phone: "555-000-9999",
            idNumber: "12345678"
        });

        expect(result).toBe("Error: Patient already registered with this ID or Email");
    });
});