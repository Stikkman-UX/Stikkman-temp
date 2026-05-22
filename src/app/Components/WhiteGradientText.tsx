interface WhiteGradientTextProps {
  text: string;
  className?: `${string}`;
}

const WhiteGradientText = ({ className, text }: WhiteGradientTextProps) => {
  return (
    <span
      className={`relative z-10 bg-gradient-to-r from-[#999999] via-[#FFFFFF] to-[#999999] text-transparent bg-clip-text ${className} `}
    >
      {text}
    </span>
  );
};

export default WhiteGradientText;
