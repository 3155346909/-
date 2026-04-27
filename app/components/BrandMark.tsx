type Props = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeMap = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-20 w-20",
};

export default function BrandMark({ size = "sm", className = "" }: Props) {
  return (
    <span
      className={
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-orange-400 via-rose-400 to-pink-500 text-white shadow-sm ring-1 ring-white/30 " +
        sizeMap[size] +
        " " +
        className
      }
      aria-label="江老师家教平台"
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[70%] w-[70%]"
        aria-hidden
      >
        {/* graduation cap */}
        <path
          d="M24 8 4 17l20 9 20-9-20-9Z"
          fill="white"
          fillOpacity="0.95"
        />
        <path
          d="M12 21v8c0 2.5 5.4 5 12 5s12-2.5 12-5v-8"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M40 18v9"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="40" cy="29" r="2" fill="white" />
      </svg>
    </span>
  );
}
