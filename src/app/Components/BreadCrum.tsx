import { Fragment } from "react";
import { IconRight } from "./IconRight";

interface Props {
  pathList: { name: string; href?: string }[];
}

const BreadCrum: React.FC<Props> = ({ pathList }) => {
  return (
    <div className="flex mb-3 md:mb-5 xl:mb-7 gap-1.5 justify-center items-center text-white font-cabinet-bold lowercase ">
      {pathList.map((ele, index) => {
        const isLast = index === pathList.length - 1;

        return isLast ? (
          <Fragment key={ele.name}>
            <span>{ele.name}</span>
          </Fragment>
        ) : (
          <Fragment key={ele.name}>
            <a key={ele.name} href={`/${ele.href}`}>
              <span className="">{ele.name}</span>
            </a>

            <IconRight className="" />
          </Fragment>
        );
      })}
    </div>
  );
};

export default BreadCrum;
