export interface User {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    gender: string;
    phone: string;
    birthDate: string;
    age: number;
    address: {
        address: string;
        city: string;
        state: string;
        stateCode: string;
        postalCode: number;
        country: string;
    };
    company: {
        department: string;
        name: string;
        title: string;
        address: {
            address: string;
            city: string;
            state: string;
            stateCode: string;
            postalCode: number;
            country: string;
        }
    }
    university: string;
    title: string;
    image: string;
    accessToken: string;
    refreshToken: string;
}