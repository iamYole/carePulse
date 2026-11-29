import PatientForm from "@/components/forms/PatientForm";
import PassKeyModel from "@/components/PassKeyModel";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

async function HomeContent({ params, searchParams }: SearchParamProps) {
  const paramsss = await searchParams;
  const isAdmin = paramsss?.admin === "true";

  return (
    <div className="flex h-screen max-h-screen">
      {isAdmin && <PassKeyModel />}

      <section className="remove-scrollbar container my-auto">
        <div className="sub-container max-w-124">
          <Image src="/assets/icons/logo-full.svg" width={1000} height={1000} alt="logo" className="mb-19 h-10 w-fit" />
          <PatientForm />
          <div className="text-14-regular mt-20 flex justify-between">
            <p className="justify-items-end text-dark-600 xl:text-left">© 2026 CarePulse</p>
            <Link href="/?admin=true" className="text-green-500">
              Admin
            </Link>
          </div>
        </div>
      </section>
      <Image
        src="/assets/images/onboarding-img.png"
        height={1000}
        width={1000}
        alt="patient"
        className="side-img max-w-[50%]"
      />
    </div>
  );
}

function Home({ params, searchParams }: SearchParamProps) {
  return (
    <Suspense>
      <HomeContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

export default Home;
