import { classMerge } from "../utils/classMerge.ts";

type Props = React.ComponentProps<"button"> & {
  isLoading?: boolean;
  variant?: "base" | "icon" | "iconSmall";
};

const variants = {
  button: {
    base: "h-12",
    icon: "h-8 w-8",
    iconSmall: "h-10 w-10",
  },
};

export function Button({
  isLoading,
  children,
  type = "button",
  variant = "base",
  className,
  ...rest
}: Props) {
  return (
    <button
      type={type}
      disabled={isLoading}
      className={classMerge([
        "flex items-center justify-center bg-green-100 rounded-lg text-white cursor-pointer hover:bg-green-200 transition ease-linear disabled:opacity-50",
        variants.button[variant],
        isLoading && "disabled:cursor-progress",
        className,
      ])}
      {...rest}
    >
      {children}
    </button>
  );
}
