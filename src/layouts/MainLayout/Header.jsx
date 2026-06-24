import Footer from "./Footer";
import Navigation from "./Navigation";
import TopBar from "./TopBar";

export default function Header() {
  return (
    <>
      <TopBar />

      <header className="header">
        <Navigation />
      </header>
    </>
  );
}
