const existingFields = (data) => {
    const { emailLogged, idNumberLogged } = data

    if (emailLogged && idNumberLogged) {
        return true
    }
}

const existingFieldsRegister = (data) => {
    const { firstName, lastName, email, idNumber, insurance, phone } = data
    if (!firstName || !lastName || !insurance || !email || !phone || !idNumber) {
        return false
    } else {
        return true
    }
}

const emailFormat = (email) => {
    return email.endsWith('@gmail.com') // Devuelve el valor booleano que resulte de la expresión.
    // Solo se aceptan correos electrónicos de gmail.
}

const verifyDataLength = (value) => {
    return value.length >= 3 && value.length <= 20
}

export { existingFields, existingFieldsRegister, emailFormat, verifyDataLength }