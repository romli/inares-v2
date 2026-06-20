import "../styles/globals.css";
import localFont from "next/font/local";

const GeistSans = localFont({
  src: "../fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={GeistSans.variable}>
      <Component {...pageProps} />
    </div>
  );
}
