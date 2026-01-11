export interface HttpStatus {
    code: number;
    name: string;
    description: string;
    category: "info" | "success" | "redirect" | "client" | "server";
}

export const httpStatuses: HttpStatus[] = [
    { code: 100, name: "Continue", description: "Server received request headers.", category: "info" },
    { code: 101, name: "Switching Protocols", description: "Server is switching protocols.", category: "info" },
    { code: 200, name: "OK", description: "The request succeeded.", category: "success" },
    { code: 201, name: "Created", description: "Request succeeded, resource created.", category: "success" },
    { code: 204, name: "No Content", description: "No content to send.", category: "success" },
    { code: 206, name: "Partial Content", description: "Partial resource returned.", category: "success" },
    { code: 301, name: "Moved Permanently", description: "URL changed permanently.", category: "redirect" },
    { code: 302, name: "Found", description: "URI changed temporarily.", category: "redirect" },
    { code: 304, name: "Not Modified", description: "Use cached version.", category: "redirect" },
    { code: 307, name: "Temporary Redirect", description: "Redirect to another URI.", category: "redirect" },
    { code: 308, name: "Permanent Redirect", description: "Resource permanently moved.", category: "redirect" },
    { code: 400, name: "Bad Request", description: "Server cannot process request.", category: "client" },
    { code: 401, name: "Unauthorized", description: "Authentication required.", category: "client" },
    { code: 403, name: "Forbidden", description: "No access rights.", category: "client" },
    { code: 404, name: "Not Found", description: "Resource not found.", category: "client" },
    { code: 405, name: "Method Not Allowed", description: "Method not supported.", category: "client" },
    { code: 408, name: "Request Timeout", description: "Server timed out.", category: "client" },
    { code: 409, name: "Conflict", description: "Request conflicts with state.", category: "client" },
    { code: 410, name: "Gone", description: "Content permanently deleted.", category: "client" },
    { code: 413, name: "Payload Too Large", description: "Request too large.", category: "client" },
    { code: 415, name: "Unsupported Media Type", description: "Media format not supported.", category: "client" },
    { code: 418, name: "I'm a teapot", description: "Server is a teapot.", category: "client" },
    { code: 422, name: "Unprocessable Entity", description: "Semantic errors.", category: "client" },
    { code: 429, name: "Too Many Requests", description: "Rate limit exceeded.", category: "client" },
    { code: 500, name: "Internal Server Error", description: "Server error.", category: "server" },
    { code: 501, name: "Not Implemented", description: "Method not supported.", category: "server" },
    { code: 502, name: "Bad Gateway", description: "Invalid gateway response.", category: "server" },
    { code: 503, name: "Service Unavailable", description: "Server not ready.", category: "server" },
    { code: 504, name: "Gateway Timeout", description: "Gateway timeout.", category: "server" },
];

export function searchStatuses(query: string): HttpStatus[] {
    const q = query.toLowerCase().trim();
    if (!q) return httpStatuses;
    return httpStatuses.filter(s => s.code.toString().includes(q) || s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q));
}

export function getCategoryColor(cat: HttpStatus["category"]): string {
    switch (cat) { case "info": return "#3b82f6"; case "success": return "#22c55e"; case "redirect": return "#eab308"; case "client": return "#f97316"; case "server": return "#ef4444"; }
}

export function getCategoryLabel(cat: HttpStatus["category"]): string {
    switch (cat) { case "info": return "Informational"; case "success": return "Success"; case "redirect": return "Redirection"; case "client": return "Client Error"; case "server": return "Server Error"; }
}
