import type { user } from "../features/auth/authTypes";

const user_key = 'auth-user'


export const saveUser = (user: user) => {

    localStorage.setItem(user_key, JSON.stringify(user))
};

export const getUser = (): user | null => {
    const data = localStorage.getItem(user_key)
    return data ? JSON.parse(data) : null
}

export const removeUser = () => {

    localStorage.removeItem(user_key)
}