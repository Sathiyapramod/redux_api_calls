const API_URL = "http://localhost:4000";

class API {
  constructor() {
    this.API_URL = API_URL;
    this.headers = {
      "Content-type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    };
  }

  async login(username, password) {
    try {
      const response = await fetch(`${this.API_URL}/auth/login`, {
        method: "POST",
        body: JSON.stringify({
          email: username,
          password,
        }),
        headers: {
          "Content-type": "application/json",
        },
      });
      return response;
    } catch (err) {
      return err;
    }
  }

  async getAllProducts() {
    try {
      const response = await fetch(`${this.API_URL}/products`, {
        method: "GET",
        headers: this.headers,
      });
      return response;
    } catch (err) {
      return err;
    }
  }
}

// open an class instance
const myAPI = new API();

export default myAPI;
