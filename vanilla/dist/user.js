"use strict";
class User {
    constructor(id, name = '', email = '', telephoneNumber = '', address = null) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.telephoneNumber = telephoneNumber;
        this.address = address;
    }
    getName() {
        return this.name;
    }
    getEmail() {
        return this.email;
    }
    getPostalAddress() {
        var _a;
        return (_a = this.address) !== null && _a !== void 0 ? _a : null;
    }
    getTelephoneNumber() {
        return this.telephoneNumber;
    }
}
