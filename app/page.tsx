import Image from "next/image";
import {
  UserButton,
  SignInButton,
  SignUpButton,
  SignedOut,
  SignedIn,
} from "@clerk/nextjs";
export default function Home() {
  return (
    <>
      {" "}
      <SignedOut>
        {" "}
        <SignInButton /> // [!code ++]
        <SignUpButton /> // [!code ++]
      </SignedOut>{" "}
      <SignedIn>
        {" "}
        <UserButton /> // [!code ++]
        <button>Like</button>
      </SignedIn>{" "}
    </>
  );
}
