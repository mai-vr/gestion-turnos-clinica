import { patients } from "../services/patients.js"

const login = (data) => {
    const { emailLogged, idNumberLogged } = data

    const foundPatient = patients.find(p => p.email === emailLogged && p.idNumber === idNumberLogged)
    if (foundPatient) {
        return `
        ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        + El paciente está registrado y ya puede navegar en la página. +
        ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        `
    } else {
        return `
        ----------------------------------
        -  El paciente debe registrarse. -
        ----------------------------------
        `
    }
}

export { login }