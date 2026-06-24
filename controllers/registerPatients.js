import { patients } from "../services/patients.js"

const register = (data) => {
    const { firstName, lastName, insurance, email, phone, idNumber } = data

    const alreadyExists = patients.some(p => p.idNumber === idNumber || p.email === email)
    if (alreadyExists) {
        return 'Error: Patient already registered with this ID or Email'
    }

    const newPatient = {
        firstName,
        lastName,
        insurance,
        email,
        phone,
        idNumber
    }

    patients.push(newPatient)
    return `
    ++++++++++++++++++++++++++++++++++++++++++++++
    +  El nuevo paciente se registró con éxito.  +
    +   Bienvenido/a ${newPatient.firstName}     +
    ++++++++++++++++++++++++++++++++++++++++++++++
    `
}

export { register }