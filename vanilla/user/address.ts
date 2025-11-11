interface Address {
    street: string;
    city: string;
    state: string;
    zip: string;
}

class Address implements Address {
    constructor(public street: string = '', 
        public city: string = '', 
        public state: string = '', 
        public zip: string = '') {
        
    }
    getStreet(): string {
        return this.street;
    }
    getCity(): string {
        return this.city;
    }
    getState(): string {
        return this.state;
    }
    getZip(): string {
        return this.zip;
    }
   
}