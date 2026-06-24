import { login } from "../controllers/loginPatients.js";
import { patients } from "../services/patients.js";

describe("Login de pacientes", () => {

    test("Debe permitir el ingreso de un paciente registrado", () => {
        const patient = patients[0]
        const result = login({
            emailLogged: patient.email,
            idNumberLogged: patient.idNumber
        });

        expect(result).toContain("El paciente está registrado");
    });

    test("Debe indicar que el paciente debe registrarse si el email es incorrecto", () => {
        const patient = patients[0]
        const result = login({
            email: "correoinexistente@gmail.com",
            idNumber: patient.idNumber
        });

        expect(result).toContain("El paciente debe registrarse");
    });

    test("Debe indicar que el paciente debe registrarse si el DNI es incorrecto", () => {
        const patient = patients[0]
        const result = login({
            email: patient.email,
            idNumber: "99999999"
        });

        expect(result).toContain("El paciente debe registrarse");
    });

    test("Debe indicar que el paciente debe registrarse si email y DNI son incorrectos", () => {
        const result = login({
            email: "nadie@gmail.com",
            idNumber: "11111111"
        });

        expect(result).toContain("El paciente debe registrarse");
    });

});