import Link from "next/link";
import Image from "next/image";
import ThemeSwithcer from "./ThemeSwithcer";
function Header() {
  return (
    <header className="header">
      <nav>
        <div className="logo">
          <Link href="/">
            <Image
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2yb_KHdVGmwOpJAooiWlth0dnQhtD16aooQ&s"
              width={30}
              height={30}
              alt="Logo Gojek"
            ></Image>
          </Link>
        </div>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/posts">About</Link>
          <Link href="/about">About</Link>
        </div>
        <ThemeSwithcer />
      </nav>
    </header>
  );
}

export default Header;
