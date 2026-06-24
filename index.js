import { login } from "./controllers/loginPatients.js"
import { register } from "./controllers/registerPatients.js"
import { bookAppointment } from "./controllers/validateAppointments.js"
import { emailFormat, existingFields, existingFieldsRegister, verifyDataLength } from "./helpers/helpers.js"

const parameters = process.argv
const values = parameters.slice(2)

const operation = values[0]
let result

const main = () => {
    switch (operation) {
        case 'login':
            const emailLogged = values[1]
            const idNumberLogged = values[2]

            if (!existingFields({ emailLogged, idNumberLogged })) {
                result = `
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                °       El email y el DNI son requeridos.      °
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                `
                break
            }
            if (!emailFormat(emailLogged)) {
                result = `
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                °          Formato de email inválido.          °           
                °         Debe terminar en @gmail.com.         °
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                `
                break
            }

            result = login({ emailLogged, idNumberLogged })
            break

        case 'register':
            const firstName = values[1]
            const lastName = values[2]
            const email = values[3]
            const idNumber = values[4]
            const insurance = values[5]
            const phone = values[6]
            const userData = { firstName, lastName, email, idNumber, insurance, phone }

            if (!existingFieldsRegister(userData)) {
                result = `
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                °      Todos los campos son obligatorios.      °
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                `
                break
            }
            if (!emailFormat(email)) {
                result = `
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                °          Formato de email inválido.          °           
                °         Debe terminar en @gmail.com.         °
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                `
                break
            }

            result = register(userData)
            break
        case 'book':
            const doctorsName = values[1]
            const date = values[2]

            console.log(doctorsName)
            if (!doctorsName) {
                result = `
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                ° El nombre del doctor es requerido.  °
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                `
                break
            }

            if (!verifyDataLength(doctorsName)) {
                result = `
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                °          El nombre del médico contiene       °           
                °          al menos tres letras.               °
                °°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°
                `
                break
            }

            result = bookAppointment(doctorsName, date)
            break
        default:
            result = `
            _________________________________
            |                               |
            | Sistema de gestión de turnos  |        
            |_______________________________|
            |                               |
            |   Opciones:                   |
            |   'login' - Iniciar sesión.   |
            |                               |
            |   'register' - Registrarse.   | 
            |                               |
            |   'book' - Reservar turno.    |
            |_______________________________|
            `
    }
    console.log(result)
    setTimeout(() => {  // Luego de un segundo y medio se puede volver a escribir en la CLI.
        process.exit(1)
    }, 1500)
}

main()