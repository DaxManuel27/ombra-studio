import Link from "next/link";
import styles from "./Button.module.css";

/** Pill button (Figma 6:12). Coral = the one main action per view; Cream = nav emphasis; Outline = secondary actions. */
export type ButtonVariant = "coral" | "cream" | "outline";

type ButtonProps = {
  href: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
};

export default function Button({ href, variant = "coral", children }: ButtonProps) {
  return (
    <Link href={href} className={`${styles.btn} ${styles[variant]}`}>
      {children}
    </Link>
  );
}
