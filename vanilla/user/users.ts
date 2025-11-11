var backendUrl = 'http://localhost:8081';
export const getUsers = async () => {
    const response = await fetch(`${backendUrl}/users`);
    const data = await response.json();
    return data.users;
}
