var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const backendUrl = 'http://localhost:8081';
const toUserRecord = (raw) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    return ({
        id: (_a = raw.id) !== null && _a !== void 0 ? _a : 0,
        firstName: (_b = raw.firstName) !== null && _b !== void 0 ? _b : '',
        lastName: (_c = raw.lastName) !== null && _c !== void 0 ? _c : '',
        phoneNumber: (_d = raw.phoneNumber) !== null && _d !== void 0 ? _d : '',
        eMail: (_e = raw.eMail) !== null && _e !== void 0 ? _e : '',
        address: raw.address
            ? {
                street: (_f = raw.address.street) !== null && _f !== void 0 ? _f : '',
                houseNumber: (_g = raw.address.houseNumber) !== null && _g !== void 0 ? _g : '',
                postCode: (_h = raw.address.postCode) !== null && _h !== void 0 ? _h : '',
                city: (_j = raw.address.city) !== null && _j !== void 0 ? _j : '',
            }
            : null,
    });
};
const formatAddress = (address) => {
    if (!address) {
        return 'address: n/a';
    }
    const streetLine = `${address.street} ${address.houseNumber}`.trim();
    const cityLine = `${address.postCode} ${address.city}`.trim();
    return `address: ${streetLine}, ${cityLine}`.replace(/\s+,/g, ',');
};
export const formatUser = (user) => {
    const name = `${user.firstName} ${user.lastName}`.trim() || 'n/a';
    const phone = user.phoneNumber || 'n/a';
    const email = user.eMail || 'n/a';
    const address = formatAddress(user.address);
    return `name: ${name} - phone: ${phone} - email: ${email} - ${address}`;
};
export const getUsers = () => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield fetch(`${backendUrl}/users`);
    if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status}`);
    }
    const data = yield response.json();
    const rawUsers = Array.isArray(data.users) ? data.users : [];
    return rawUsers.map(toUserRecord);
});
export const formatUsers = (users) => users.map(formatUser);
const toLower = (value) => (value !== null && value !== void 0 ? value : '').toLowerCase();
export const filterUsers = (users, term) => {
    const normalized = toLower(term.trim());
    if (!normalized) {
        return users;
    }
    return users.filter((user) => {
        var _a, _b, _c, _d, _e, _f;
        const name = toLower(`${(_a = user.firstName) !== null && _a !== void 0 ? _a : ''} ${(_b = user.lastName) !== null && _b !== void 0 ? _b : ''}`);
        const phone = toLower(user.phoneNumber);
        const email = toLower(user.eMail);
        const address = user.address
            ? toLower(`${(_c = user.address.street) !== null && _c !== void 0 ? _c : ''} ${(_d = user.address.houseNumber) !== null && _d !== void 0 ? _d : ''} ${(_e = user.address.postCode) !== null && _e !== void 0 ? _e : ''} ${(_f = user.address.city) !== null && _f !== void 0 ? _f : ''}`)
            : '';
        return (name.includes(normalized) ||
            phone.includes(normalized) ||
            email.includes(normalized) ||
            address.includes(normalized));
    });
};
