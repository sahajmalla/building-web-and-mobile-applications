"use strict";
class User {
    constructor(id, firstName = '', lastName = '', phoneNumber = '', eMail = '', address = null) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.phoneNumber = phoneNumber;
        this.eMail = eMail;
        this.address = address;
    }
    getFullName() {
        return `${this.firstName} ${this.lastName}`.trim();
    }
    getPhoneNumber() {
        return this.phoneNumber;
    }
    getEmail() {
        return this.eMail;
    }
    getAddress() {
        var _a;
        return (_a = this.address) !== null && _a !== void 0 ? _a : null;
    }
}
