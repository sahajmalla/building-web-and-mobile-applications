async function loadJsonFile(filename: string): Promise<any> {
    const response = await fetch(filename);
    const data = await response.json();
    return data;
}

async function getUsers(): Promise<User[]> {
    const data = await loadJsonFile('users.json');
    const users = data.users.map((user: any) => {
        let address: Address | null = null;
        if (user.address) {
            address = new Address(
                user.address.street || '',
                user.address.houseNumber || '',
                user.address.postCode || '',
                user.address.city || ''
            );
        }
        
        return new User(
            user.id || 0,
            user.firstName || '',
            user.lastName || '',
            user.phoneNumber || '',
            user.eMail || '',
            address
        );
    });
    console.log(users);
    return users;
}