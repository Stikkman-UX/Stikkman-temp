"use client";

import { useState } from "react";
import Faq from "./Faq";

interface ListingFaqProps {
  question: string;
  answer: string;
  isOpened: boolean;
}

const ListingFaq = ({ data }: { data: ListingFaqProps[] }) => {
  const [allFaqs, setAllFaqs] = useState(data);

  const handleToggle = (question: string) => {
    const result = allFaqs.map((ele) => {
      if (ele.question == question) {
        return { ...ele, ...{ isOpened: !ele.isOpened } };
      } else {
        return { ...ele, ...{ isOpened: false } };
      }
    });

    setAllFaqs(result);
  };

  return (
    <div className="grid gap-4 ">
      {allFaqs.map((ele, i) => {
        return (
          <div className="grid gap-2 " key={ele.question}>
            {i > 0 && (
              <div className="w-full h-0.5 bg-gradient-to-r from-[#87888A40] via-[#EAECF040] to-[#87888A40] "></div>
            )}
            <Faq data={ele} handleToggle={handleToggle} />
          </div>
        );
      })}
    </div>
  );
};

export default ListingFaq;
