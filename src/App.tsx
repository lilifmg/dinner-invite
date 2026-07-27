import IndexPage from "./interfaces/web/pages/index";
import ChooseRestaurantPage from "./interfaces/web/pages/choose-restaurant";
import ThanksPage from "./interfaces/web/pages/thanks";
import NotAllowedPage from "./interfaces/web/pages/not-allowed";
import AdminPage from "./interfaces/web/pages/admin";

export default function App() {
  const path = window.location.pathname;

  if (path === "/choose-restaurant") {
    return <ChooseRestaurantPage />;
  }

  if (path === "/thanks") {
    return <ThanksPage />;
  }

  if (path === "/not-allowed") {
    return <NotAllowedPage />;
  }

  if (path === "/admin") {
    return <AdminPage />;
  }

  return <IndexPage />;
}