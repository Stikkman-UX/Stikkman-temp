interface Props {
  direction?: "left" | "right";
  height?: string;
  data: any[];
  marginLeft?: string;
  className?: string;
  pause?: boolean;
}

const LogoSection: React.FC<Props> = ({
  direction,
  height,
  data,
  className,
  marginLeft,
  pause,
}) => {
  return (
    <div className={`logos w-full flex relative`}>
      <div
        id="listing-logos"
        className={`flex min-w-max space-x-12 lg:space-x-28 2xl:space-x-32 ${
          pause
            ? ""
            : direction === "left"
            ? "animate-carousel"
            : "animate-carousel-reverse"
        } ${className} `}
      >
        {data.concat(data).map((logo, i) => (
          <div
            key={i}
            className={`inline-block mx-auto w-max content-center ${height}${
              i === 0 && `ml-12 lg:ml-28 2xl:ml-32 ${marginLeft}`
            } `}
          >
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoSection;
