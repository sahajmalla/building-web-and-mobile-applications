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
            let address = null;
            if (user.address) {
                address = new Address(user.address.street || '', user.address.houseNumber || '', user.address.postCode || '', user.address.city || '');
            }
            return new User(user.id || 0, user.firstName || '', user.lastName || '', user.phoneNumber || '', user.eMail || '', address);
        });
        console.log(users);
        return users;
    });
}
