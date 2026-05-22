import Link from "next/link";
import Button from "./Button";

interface CollaborationProps {
  children: React.ReactNode;
}

const CollabSection = ({ children }: CollaborationProps) => {
  return (
    <div className="relative w-full h-full px-4 xl:px-0 bg-black rounded-[10px] md:rounded-[18px] ">
      <video
        className="absolute inset-0 h-full w-full object-cover rounded-[10px] md:rounded-[18px] "
        autoPlay
        muted
        loop
        controls={false}
        playsInline
        src="/collab.mp4"
      />

      <section className="absolute left-0 bottom-7 w-full flex flex-col gap-6 justify-center items-center xl:inset-0 xl:flex-row xl:justify-between xl:px-16 ">
        {children}

        <Link href='/contactus'>
          <Button
            ripple
            className="px-3.5 py-2 rounded-[18px] xl:h-[75px] xl:px-8 xl:py-5 xl:rounded-[44px] "
            iconClassName="basis-3.5 h-3.5 xl:basis-8 xl:h-8 "
            buttonTextClassName="text-[10px] leading-[16px] font-semibold xl:text-[25px] xl:leading-[38px] "
          >
            Let's Talk
          </Button>
        </Link>
      </section>
    </div>
  );
};

export default CollabSection;
