interface User {
    id: number;
    name: string;
    email: string;
    telephoneNumber: string;
    postalAddress: Address | null;
    
}

class User implements User {
    constructor(public id: number, 
        public name: string = '', 
        public email: string = '', 
        public telephoneNumber: string = '',
        public postalAddress: Address | null = null) {
        
    }
    getName(): string {
        return this.name;
    }
    getEmail(): string {
        return this.email;
    }
    getPostalAddress(): Address | null {
        return this.postalAddress ?? null;
    }
    getTelephoneNumber(): string {
        return this.telephoneNumber;
    }
}

