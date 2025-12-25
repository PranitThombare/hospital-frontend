export function getPayload(token) {
    if (!token) return null;
    try {
        return JSON.parse(atob(token.split(".")[1]));
    } catch {
        return null;
    }
}

export function getUserInfo() {
    const token = localStorage.getItem("token");
    const payload = getPayload(token);
    return {
        token,
        role: payload?.role || null,
    };
}