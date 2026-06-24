const doctors = [
    {
        firstName: 'Andres',
        lastName: 'Gonzalez',
        specialty: 'Plastic surgeon',
        registrationNumber: 37605, // Matrícula.
        schedule: [
            {
                dayOfWeek: 1, // Lunes
                startTime: '09:00',
                endTime: '13:00'
            },
            {
                dayOfWeek: 3, // Miércoles
                startTime: '15:00',
                endTime: '19:00'
            },
            {
                dayOfWeek: 5, // Viernes
                startTime: '08:00',
                endTime: '12:00'
            }
        ]
    }
]

export { doctors }