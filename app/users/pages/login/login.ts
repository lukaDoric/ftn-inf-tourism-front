import { initAuth } from "../../../auth";
import { UserService } from "../../service/user.service";

const userService = new UserService();
const submitButton = document.querySelector("#submit") as HTMLElement;

function handleLogin(event: Event) {
  event.preventDefault();

  const form = document.querySelector("form") as HTMLFormElement;
  const formData = new FormData(form);
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  userService
    .login(username, password)
    .then((user) => {
      localStorage.setItem("username", user.username);
      localStorage.setItem("role", user.role);
      localStorage.setItem("id", user.id.toString());
      initAuth();
      window.location.href = "/index.html";
    })
    .catch((error) => {
      console.error("Login failed", error.message);
      alert("Login failed. Please check your credentials.");
    });
}

if (submitButton) {
  submitButton.addEventListener("click", handleLogin);
}
initAuth();
