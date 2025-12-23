import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";
import { cn } from "../../lib/cn";

type Variant = "primary" | "secondary" | "danger";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({ variant = "primary", className, ...props }: Props) {
  return <button className={cn(styles.btn, styles[variant], className)} {...props} />;
}
