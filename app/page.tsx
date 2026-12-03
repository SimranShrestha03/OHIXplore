import { Poppins, Inter } from "next/font/google";
import EnterChallenges from "@/components/EnterChallenges";

const heading = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-heading" });
const body = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <main className={`landing ${body.className} ${heading.variable}`}>
      <h1 className={heading.className}>WELCOME TO THE OHI XPLORE CTF</h1>
      <p className={`sub ${heading.className}`}>Online Health Information Exploration Challenges</p>
      <p className="lead">
        Train your problem-solving skills, explore OHI topics, including misinfo concepts, and work on
        hands-on challenges designed to help you learn by doing.
      </p>
      <EnterChallenges />
    </main>
  );
}
