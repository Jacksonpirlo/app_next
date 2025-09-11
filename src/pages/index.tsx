import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const numbers = () => {
    for (let i = 0; i <= 100; i++) {
        if (i % 2 == 0 && i % 5 == 0) {
            console.log(i,'Fizz');
        } else if (i % 3 == 0) {
            console.log(i,'Buzz')
        } else if (i % 5 == 0) {
            console.log(i,'FizzBuzz')
        }
    }
}
numbers()
  return (
    <section>
      <h1>Fizz buzz</h1>
    </section>
  );
}
