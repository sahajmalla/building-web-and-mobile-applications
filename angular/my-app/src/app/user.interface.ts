import { Address } from './address.interface';

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    eMail: string;
    address: Address | null;
}
