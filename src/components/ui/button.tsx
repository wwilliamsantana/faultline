import type { ComponentProps } from "react";

export function Button({ primary, className = "", type = "button", ...props }:
  ComponentProps<"button"> & { primary?: boolean }) {
  return <button type={type} className={`action ${primary ? "primary" : ""} ${className}`} {...props} />;
}
