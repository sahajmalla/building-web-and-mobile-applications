"use strict";
class Address {
    constructor(street = '', city = '', state = '', zip = '') {
        this.street = street;
        this.city = city;
        this.state = state;
        this.zip = zip;
    }
    getStreet() {
        return this.street;
    }
    getCity() {
        return this.city;
    }
    getState() {
        return this.state;
    }
    getZip() {
        return this.zip;
    }
}
