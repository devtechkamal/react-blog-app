// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Auth {
  export interface Register {
    name: string;
    email: string;
    password: string;
  }

  export interface Login {
    email: string;
    password: string;
  }
}
