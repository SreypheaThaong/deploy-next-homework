import Image from "next/image";
import RegisterComponent from "./_components/register";

export default function Home() {
  return (
    <div className=" container mx-auto my-12 flex flex-col gap-6 items-center justify-center ">
      <RegisterComponent />
    </div>
  );
}
