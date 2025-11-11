"use strict";
class User {
    constructor(id, name = '', email = '', telephoneNumber = '', postalAddress = null) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.telephoneNumber = telephoneNumber;
        this.postalAddress = postalAddress;
    }
    getName() {
        return this.name;
    }
    getEmail() {
        return this.email;
    }
    getPostalAddress() {
        var _a;
        return (_a = this.postalAddress) !== null && _a !== void 0 ? _a : null;
    }
    getTelephoneNumber() {
        return this.telephoneNumber;
    }
}
