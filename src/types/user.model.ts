export namespace User {
    export interface Data {
        id?: number;
        name: string;
        email: string;
        password: string;
        role?: Role;
    }

    export type Role = "Admin" | "User";
}

export const userData: User.Data[] = [
    {
        id: 1,
        name: "Super Admin",
        email: "admin@wdcoders.com",
        password: "123456",
        role: "Admin",
    },
    {
        id: 1,
        name: "Sachin Kumar",
        email: "sachin@wdcoders.com",
        password: "123456",
        role: "User",
    },
];
