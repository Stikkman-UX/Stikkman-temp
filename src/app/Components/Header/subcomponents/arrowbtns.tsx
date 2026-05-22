interface ArrowBtns {
  callback: () => void;
  isPurple?: boolean;
}

export const ArrowLeftButton = ({ callback, isPurple }: ArrowBtns) => {
  return (
    <button className="" onClick={callback} type="button">
      <svg
        className={`mobile-arrow-svg [@media(min-width:840px)]:hidden duration-300 ${ isPurple ? 'fill-[rgb(57,43,85)]' : 'fill-[#f2f2f2]' }`}
        width="13"
        height="12"
        viewBox="0 0 13 12"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="arrow_back_ios">
          <mask
            id="mask0_2119_29110"
            style={{ maskType: "alpha" }}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="13"
            height="12"
          >
            <rect id="Bounding box" x="0.764648" width="12" height="12" />
          </mask>
          <g mask="url(#mask0_2119_29110)">
            <path
              id="arrow_back_ios_2"
              d="M5.76465 11.001L0.764648 6.00098L5.76465 1.00098L6.65215 1.88848L2.53965 6.00098L6.65215 10.1135L5.76465 11.001Z"
            />
          </g>
        </g>
      </svg>
      <svg
        className={`arrow-svg hidden [@media(min-width:840px)]:inline duration-300 ${ isPurple ? 'fill-[rgb(57,43,85)]' : 'fill-[#f2f2f2]' }`}
        width="19"
        height="19"
        viewBox="0 0 19 19"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="icon-arrow-right">
          <path
            id="Shape"
            d="M10.2964 3.96522C10.0037 3.67252 9.52915 3.67252 9.23646 3.96522L3.99004 9.21163C3.69735 9.50433 3.69735 9.97887 3.99004 10.2716L9.23646 15.518C9.52915 15.8107 10.0037 15.8107 10.2964 15.518C10.5891 15.2253 10.5891 14.7507 10.2964 14.458L6.32943 10.4911H15.0128C15.4268 10.4911 15.7623 10.1555 15.7623 9.7416C15.7623 9.32767 15.4268 8.99211 15.0128 8.99211H6.32943L10.2964 5.02515C10.5891 4.73246 10.5891 4.25791 10.2964 3.96522Z"
          />
        </g>
      </svg>
    </button>
  );
};

export const ArrowRightButton = ({ callback, isPurple }: ArrowBtns) => {
  return (
    <button className="" onClick={callback} type="button">
      <svg
        className={`mobile-arrow-svg [@media(min-width:840px)]:hidden rotate-180 duration-300 ${ isPurple ? 'fill-[rgb(57,43,85)]' : 'fill-[#f2f2f2]' }`}
        width="13"
        height="12"
        viewBox="0 0 13 12"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="arrow_back_ios">
          <mask
            id="mask0_2119_29110"
            style={{ maskType: "alpha" }}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="13"
            height="12"
          >
            <rect id="Bounding box" x="0.764648" width="12" height="12" />
          </mask>
          <g mask="url(#mask0_2119_29110)">
            <path
              id="arrow_back_ios_2"
              d="M5.76465 11.001L0.764648 6.00098L5.76465 1.00098L6.65215 1.88848L2.53965 6.00098L6.65215 10.1135L5.76465 11.001Z"
            />
          </g>
        </g>
      </svg>
      <svg
        className={`arrow-svg hidden [@media(min-width:840px)]:inline duration-500 ${ isPurple ? 'fill-[rgb(57,43,85)]' : 'fill-[#f2f2f2]' }`}
        width="19"
        height="19"
        viewBox="0 0 19 19"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="icon-arrow-right">
          <path
            id="Shape"
            d="M8.97521 3.96522C9.26791 3.67252 9.74246 3.67252 10.0351 3.96522L15.2816 9.21163C15.5743 9.50433 15.5743 9.97887 15.2816 10.2716L10.0351 15.518C9.74246 15.8107 9.26791 15.8107 8.97521 15.518C8.68252 15.2253 8.68252 14.7507 8.97521 14.458L12.9422 10.4911H4.25877C3.84483 10.4911 3.50928 10.1555 3.50928 9.7416C3.50928 9.32767 3.84483 8.99211 4.25877 8.99211H12.9422L8.97521 5.02515C8.68252 4.73246 8.68252 4.25791 8.97521 3.96522Z"
          />
        </g>
      </svg>
    </button>
  );
};
