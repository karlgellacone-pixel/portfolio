import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Hi, I'm Karl Gellacone.</h1>
      <p className="muted">
        I'm a BSIT student at HCDC who enjoys learning how to build websites
        and software that are simple and easy to use.
      </p>
      <Link href="/about" className="btn">About me</Link>
      <Link href="/contacts" className="btn ghost">Get in touch</Link>
    </>
  );
}