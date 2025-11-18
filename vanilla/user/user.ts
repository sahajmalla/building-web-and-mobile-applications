interface User {
    id: number;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    eMail: string;
    address: Address | null;
}

class User implements User {
    constructor(
        public id: number,
        public firstName: string = '',
        public lastName: string = '',
        public phoneNumber: string = '',
        public eMail: string = '',
        public address: Address | null = null
    ) {}

    getFullName(): string {
        return `${this.firstName} ${this.lastName}`.trim();
    }

    getPhoneNumber(): string {
        return this.phoneNumber;
    }

    getEmail(): string {
        return this.eMail;
    }

    getAddress(): Address | null {
        return this.address ?? null;
    }
}