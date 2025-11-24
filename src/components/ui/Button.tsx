import { ComponentProps } from "react";

export type ButtonProps = ComponentProps<"button">;

export default function Button({ children, className, ...props }: ButtonProps) {
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}
