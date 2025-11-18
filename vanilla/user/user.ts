interface User {
    id: number;
    name: string;
    email: string;
    telephoneNumber: string;
    address: Address | null;
    
}

class User implements User {
    constructor(public id: number, 
        public name: string = '', 
        public email: string = '', 
        public telephoneNumber: string = '',
        public address: Address | null = null) {
        
    }
    getName(): string {
        return this.name;
    }
    getEmail(): string {
        return this.email;
    }
    getPostalAddress(): Address | null {
        return this.address ?? null;
    }
    getTelephoneNumber(): string {
        return this.telephoneNumber;
    }
}

