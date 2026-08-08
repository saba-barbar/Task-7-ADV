export interface FormField {
    label: string;
    type: string;
    placeholder: string;
}

export const FormData: FormField[][] = [
    [
        {
            label: 'Name and Surname',
            type: 'text',
            placeholder: 'Enter your name and surname',
        },
        {
            label: 'Email Address',
            type: 'email',
            placeholder: 'Enter your email address',
        },
    ],
    [
        {
            label: 'Telephone Number',
            type: 'number',
            placeholder: 'Enter your telephone number',
        },
        {
            label: 'Service Type',
            type: 'text',
            placeholder: 'Select the service types',
        },
    ],
    [
        {
            label: 'Date',
            type: 'date',
            placeholder: 'Select the date',
        },
        {
            label: 'Time',
            type: 'time',
            placeholder: 'Select the time',
        },
    ],
];