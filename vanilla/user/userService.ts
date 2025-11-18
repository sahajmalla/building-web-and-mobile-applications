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
                user.address.city || '',
                user.address.state || '',
                user.address.zip || ''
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