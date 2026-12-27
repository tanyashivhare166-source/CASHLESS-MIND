import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Cashless Mind | The ₹200 Canteen Challenge",description:"An independent student research lab exploring cash and UPI spending choices."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
