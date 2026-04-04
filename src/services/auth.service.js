import createApiClient from "./api.service";

class AuthService {
    constructor(baseUrl = "/api/auth") {
        this.api = createApiClient(baseUrl);
    }

    async register(username, email, password) {
        return (
            await this.api.post("/register", {
                username,
                email,
                password,
            })
        ).data;
    }

    async login(email, password) {
        return (
            await this.api.post("/login", {
                email,
                password,
            })
        ).data;
    }

    async getCurrentUser() {
        return (await this.api.get("/me")).data;
    }

    logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    }

    isAuthenticated() {
        return !!localStorage.getItem("token");
    }

    getToken() {
        return localStorage.getItem("token");
    }

    setToken(token) {
        localStorage.setItem("token", token);
    }

    setUser(user) {
        localStorage.setItem("user", JSON.stringify(user));
    }

    getUser() {
        const user = localStorage.getItem("user");
        return user ? JSON.parse(user) : null;
    }
}

export default new AuthService();
