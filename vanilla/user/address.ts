interface Address {
    street: string;
    houseNumber: string;
    postCode: string;
    city: string;
}

class Address implements Address {
    constructor(
        public street: string = '',
        public houseNumber: string = '',
        public postCode: string = '',
        public city: string = ''
    ) {}

    getStreet(): string {
        return this.street;
    }

    getHouseNumber(): string {
        return this.houseNumber;
    }

    getPostCode(): string {
        return this.postCode;
    }

    getCity(): string {
        return this.city;
    }
}