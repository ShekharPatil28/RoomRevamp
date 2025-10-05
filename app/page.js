"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Header from "./dashboard/_components/Header";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleGoToDashboard = ()   => {
    router.push("/dashboard");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url("/back.jpg")' }} // Make sure bg.jpg is in public/
    >
      <Header />

      <div className="flex flex-col items-center justify-center min-h-[80vh] backdrop-blur-sm bg-white/60 p-8 rounded-xl m-4">
        <h2 className="text-5xl font-bold text-primary mb-12">
          Welcome to RoomRevamp
        </h2>

        {/* Side-by-side images */}
        <div className="flex gap-6 mb-10 flex-wrap justify-center">
          <div>
            <Image
              src="/room1.jpg"
              alt="Room design 1"
              width={400}
              height={300}
              className="rounded-xl shadow-xl"
            />
          </div>
          <div>
            <Image
              src="/room2.png"
              alt="Room design 2"
              width={400}
              height={300}
              className="rounded-xl shadow-xl"
            />
          </div>
        </div>

        <Button onClick={handleGoToDashboard} className="px-6 py-3 mb-16">
          Get Started
        </Button>

        {/* Specialities Section */}
        <div className="w-full max-w-5xl px-6">
          {/* <h3 className="text-3xl font-semibold text-center text-primary mb-10">
            Why RoomRevamp?
          </h3> */}

          <div className="flex flex-col md:flex-row justify-between gap-6">
            {/* Feature 1 */}
            <div className="flex-1 bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl font-bold text-primary mb-2">1</div>
              <p className="text-lg font-medium">Convert your room with AI styling</p>
            </div>

            {/* Feature 2 */}
            <div className="flex-1 bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl font-bold text-primary mb-2">2</div>
              <p className="text-lg font-medium">View the redesigned room instantly</p>
            </div>

            {/* Feature 3 */}
            <div className="flex-1 bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl font-bold text-primary mb-2">3</div>
              <p className="text-lg font-medium">Download the transformed image</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
