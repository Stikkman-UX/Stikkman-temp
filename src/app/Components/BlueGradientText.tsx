interface BlueGradientTextProps {
  text: string;
  className?: string;
  onClick?: () => void;
}

const BlueGradientText = ({
  text,
  className,
  onClick,
}: BlueGradientTextProps) => {
  return (
    <span
      onClick={onClick}
      className={`bg-gradient-to-r from-[#8667CE] via-[#DCDCDC] to-[#8667CE] text-transparent bg-clip-text relative z-10 ${className}`}
    >
      {text}
    </span>
  );
};

export default BlueGradientText;
