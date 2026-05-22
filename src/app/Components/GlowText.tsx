interface GlowTextProps {
  text: string;
  className?: string;
  onClick?: () => void;
}

const GlowText = ({ text, className, onClick }: GlowTextProps) => {
  return (
    <span
      onClick={onClick}
      className={`text-[#EBEBEB] relative z-10 font-cabinet-normal pointer-events-none drop-shadow-[0_0_1px_#EBEBEB]  ${className}`}
    >
      {text}
    </span>
  );
};

export default GlowText;
