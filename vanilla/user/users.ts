const backendUrl = 'http://localhost:8081';

type RawAddress = {
    street?: string;
    houseNumber?: string;
    postCode?: string;
    city?: string;
};

type RawUser = {
    id?: number;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    eMail?: string;
    address?: RawAddress | null;
};

export interface UserAddress {
    street: string;
    houseNumber: string;
    postCode: string;
    city: string;
}

export interface UserRecord {
    id: number;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    eMail: string;
    address: UserAddress | null;
}

const toUserRecord = (raw: RawUser): UserRecord => ({
    id: raw.id ?? 0,
    firstName: raw.firstName ?? '',
    lastName: raw.lastName ?? '',
    phoneNumber: raw.phoneNumber ?? '',
    eMail: raw.eMail ?? '',
    address: raw.address
        ? {
              street: raw.address.street ?? '',
              houseNumber: raw.address.houseNumber ?? '',
              postCode: raw.address.postCode ?? '',
              city: raw.address.city ?? '',
          }
        : null,
});

const formatAddress = (address: UserAddress | null): string => {
    if (!address) {
        return 'address: n/a';
    }

    const streetLine = `${address.street} ${address.houseNumber}`.trim();
    const cityLine = `${address.postCode} ${address.city}`.trim();

    return `address: ${streetLine}, ${cityLine}`.replace(/\s+,/g, ',');
};

export const formatUser = (user: UserRecord): string => {
    const name = `${user.firstName} ${user.lastName}`.trim() || 'n/a';
    const phone = user.phoneNumber || 'n/a';
    const email = user.eMail || 'n/a';
    const address = formatAddress(user.address);

    return `name: ${name} - phone: ${phone} - email: ${email} - ${address}`;
};

export const getUsers = async (): Promise<UserRecord[]> => {
    const response = await fetch(`${backendUrl}/users`);

    if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status}`);
    }

    const data = await response.json();
    const rawUsers: RawUser[] = Array.isArray(data.users) ? data.users : [];

    return rawUsers.map(toUserRecord);
};

export const formatUsers = (users: UserRecord[]): string[] => users.map(formatUser);

const toLower = (value: string | null | undefined): string => (value ?? '').toLowerCase();

export const filterUsers = (users: UserRecord[], term: string): UserRecord[] => {
    const normalized = toLower(term.trim());

    if (!normalized) {
        return users;
    }

    return users.filter((user) => {
        const name = toLower(`${user.firstName ?? ''} ${user.lastName ?? ''}`);
        const phone = toLower(user.phoneNumber);
        const email = toLower(user.eMail);
        const address = user.address
            ? toLower(
                  `${user.address.street ?? ''} ${user.address.houseNumber ?? ''} ${user.address.postCode ?? ''} ${user.address.city ?? ''}`
              )
            : '';

        return (
            name.includes(normalized) ||
            phone.includes(normalized) ||
            email.includes(normalized) ||
            address.includes(normalized)
        );
    });
};
