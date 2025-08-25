export interface user {
    name: string,
    email: string
    password:string
}

export interface authState {
    user: user | null,
    isAuthenticated: boolean
}
