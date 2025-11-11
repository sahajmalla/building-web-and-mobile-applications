"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function loadJsonFile(filename) {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch(filename);
        const data = yield response.json();
        return data;
    });
}
function getUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        const data = yield loadJsonFile('users.json');
        const users = data.users.map((user) => {
            // Create Address object if postalAddress exists, otherwise null
            let address = null;
            if (user.postalAddress) {
                address = new Address(user.postalAddress.street || '', user.postalAddress.city || '', user.postalAddress.state || '', user.postalAddress.zip || '');
            }
            // Create User with defaults for missing fields
            return new User(user.id || 0, user.name || '', user.email || '', user.telephoneNumber || '', address);
        });
        console.log(users);
        return users;
    });
}
