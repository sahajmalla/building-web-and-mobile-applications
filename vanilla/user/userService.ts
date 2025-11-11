async function loadJsonFile(filename: string): Promise<any> {
    const response = await fetch(filename);
    const data = await response.json();
    return data;
}

async function getUsers(): Promise<User[]> {
    const data = await loadJsonFile('users.json');
    const users = data.users.map((user: any) => {
        let address: Address | null = null;
        if (user.postalAddress) {
            address = new Address(
                user.postalAddress.street || '',
                user.postalAddress.city || '',
                user.postalAddress.state || '',
                user.postalAddress.zip || ''
            );
        }
        
        return new User(
            user.id || 0,
            user.name || '',
            user.email || '',
            user.telephoneNumber || '',
            address
        );
    });
    console.log(users);
    return users;
}