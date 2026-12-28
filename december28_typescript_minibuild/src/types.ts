export type Application = {
    company : string,
    role: string,
    status: "Applied" | "Interview" | "Rejected";//String Literal Union Type.
};