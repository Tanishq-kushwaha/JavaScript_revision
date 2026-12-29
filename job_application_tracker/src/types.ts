


//Aplication type structure
export type Application = {
    id: string,
    Company: string,
    Role: string,
    Date: string,
    Source: string,
    Status: "Applied" | "Interview" | "Rejected" | "Offer",
}