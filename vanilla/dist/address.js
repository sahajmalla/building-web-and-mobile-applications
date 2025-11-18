"use strict";
class Address {
    constructor(street = '', houseNumber = '', postCode = '', city = '') {
        this.street = street;
        this.houseNumber = houseNumber;
        this.postCode = postCode;
        this.city = city;
    }
    getStreet() {
        return this.street;
    }
    getHouseNumber() {
        return this.houseNumber;
    }
    getPostCode() {
        return this.postCode;
    }
    getCity() {
        return this.city;
    }
}
