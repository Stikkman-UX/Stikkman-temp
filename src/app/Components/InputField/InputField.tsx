import Image from "next/image";
import errorIcon from "./icn_inner.svg";

interface Props {
  label: string;
  required?: boolean;
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  hasError?: boolean;
  errorMessage?: string;
  autoComplete?: "on" | "off";
}

const InputField: React.FC<Props> = ({
  label,
  required,
  name,
  value,
  onChange,
  className,
  hasError,
  errorMessage = "",
  autoComplete,
}) => {
  return (
    <section className="w-full ">
      <div
        className={`relative rounded-[4px] border border-[#593D99] ${
          !hasError ? "bg-white bg-opacity-5" : "border-red-500 "
        } `}
      >
        {!value && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium leading-[19.6px] text-[#FFFFFF94] pointer-events-none">
            {label}
            {required && <span className="text-[#D32115] "> *</span>}
          </div>
        )}
        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          className={`w-full h-full bg-transparent p-4 rounded-[4px] ${className} text-sm text-white font-normal leading-[19.6px] outline-none focus:border focus:border-white`}
        />

        {hasError && (
          <Image
        priority
        fetchPriority="high"
        loading="eager"
            src={errorIcon}
            alt="Error"
            className="absolute right-4 top-1/2 -translate-y-1/2 "
          />
        )}
      </div>

      {errorMessage && (
        <p className="text-xs font-normal leading-[19.6px] text-[#D32115] lg:text-sm lg:font-normal lg:leading-[19.6px] ">
          {errorMessage || "Please fill out this field"}
        </p>
      )}
    </section>
  );
};

export default InputField;
