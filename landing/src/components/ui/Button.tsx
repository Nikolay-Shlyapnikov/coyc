import { Slot } from "@radix-ui/react-slot";
import { type ButtonHTMLAttributes, forwardRef, type ReactNode } from "react";

import { cn } from "@/lib/cn";

/**
 * Кнопка лендинга. API как у `src/components/ui/Button.tsx` платформы
 * (`variant`, `size`, `rightIcon`, `fullWidth`, `asChild`), но с палитрой B.
 * Для ссылок — `asChild` + `<PlatformLink>` или `<a>`.
 */

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  iconOnly?: boolean;
  fullWidth?: boolean;
  asChild?: boolean;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-[18px] text-[15px] gap-2",
  md: "min-h-12 px-5 text-base gap-2.5",
  lg: "min-h-14 px-[26px] text-base gap-2.5",
};

const iconOnlySizeClasses: Record<ButtonSize, string> = {
  sm: "size-11 p-0",
  md: "size-12 p-0",
  lg: "size-14 p-0",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary-500 text-on-primary hover:bg-primary-400",
  secondary:
    "bg-transparent text-foreground shadow-[inset_0_0_0_1.5px_var(--color-surface-hover)] hover:bg-surface hover:shadow-[inset_0_0_0_1.5px_var(--color-muted)]",
  ghost: "bg-surface-muted text-foreground hover:bg-surface-hover",
};

export interface ButtonClassOptions {
  variant?: ButtonVariant | undefined;
  size?: ButtonSize | undefined;
  iconOnly?: boolean | undefined;
  fullWidth?: boolean | undefined;
}

/** Классы кнопки — для ссылок, которые выглядят как кнопка. */
export const buttonClasses = ({
  variant = "primary",
  size = "md",
  iconOnly = false,
  fullWidth = false,
}: ButtonClassOptions = {}): string =>
  cn(
    "inline-flex items-center justify-center rounded-[var(--radius-control)] font-semibold leading-tight text-center",
    "transition-[background-color,box-shadow,transform] duration-[var(--motion-base)] ease-[var(--ease-standard)]",
    "active:scale-[0.98] focus-visible:shadow-[var(--shadow-focus)] focus:outline-none",
    iconOnly ? iconOnlySizeClasses[size] : sizeClasses[size],
    variantClasses[variant],
    fullWidth && "w-full",
  );

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant,
      size,
      iconOnly,
      fullWidth,
      leftIcon,
      rightIcon,
      asChild,
      className,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const classes = cn(buttonClasses({ variant, size, iconOnly, fullWidth }), className);

    if (asChild) {
      return (
        <Slot ref={ref} className={classes} {...props}>
          {children}
        </Slot>
      );
    }

    return (
      <button ref={ref} type={type} className={classes} {...props}>
        {leftIcon && (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {children}
        {rightIcon && (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    );
  },
);
Button.displayName = "Button";
