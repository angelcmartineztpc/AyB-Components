import localFont from "next/font/local";

export const gotham = localFont({
    src: [
    {
      path: "./fonts/gotham/Gotham-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/gotham/Gotham-Book.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/gotham/Gotham-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/gotham/Gotham-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-gotham", // Variable CSS que lee Tailwind en @theme
  display: "swap",
});