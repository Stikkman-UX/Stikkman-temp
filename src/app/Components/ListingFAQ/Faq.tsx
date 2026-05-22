import React from "react";

interface FaqProps {
  data: ListingFaqProps;
  handleToggle: (question: string) => void;
}

interface ListingFaqProps {
  question: string;
  answer: string;
  isOpened: boolean;
}

const Faq = ({ data, handleToggle }: FaqProps) => {
  return (
    <div
      onClick={() => handleToggle(data.question)}
      className="cursor-pointer py-2.5 overflow-hidden "
    >
      <section className="flex justify-between ">
        <div
          className={`text-sm xl:text-lg xl:leading-[21px] font-cabinet-medium ${
            data.isOpened ? "text-[#F2F2F2]" : "text-[#8E8E8E]"
          } `}
        >
          {data.question}
        </div>

        {data.isOpened ? (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="minus-circle">
              <path
                id="Icon"
                d="M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
                stroke="#7C54BF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        ) : (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="plus-circle">
              <path
                id="Icon"
                d="M12 8V16M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
                stroke="#7C54BF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        )}
      </section>

      <div
        className={`mt-2 text-base leading-[18px] font-cabinet-normal text-[#8E8E8E] transition-all duration-300 ${
          data.isOpened ? "visible h-auto " : "invisible h-0 "
        }`}
      >
        {data.answer}
      </div>
    </div>
  );
};

export default Faq;
