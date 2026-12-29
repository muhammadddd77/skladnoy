import { logout } from "./actions";

export async function exit() {
  try {
    await logout();
  } finally {
    window.location.replace("/login");
  }
}
