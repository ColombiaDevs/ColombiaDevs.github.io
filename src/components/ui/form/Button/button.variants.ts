import { cva, type VariantProps } from 'class-variance-authority';

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2',
    'font-medium rounded-md',
    'transition-[background,box-shadow,color,border-color] duration-200 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary:
          'btn-primary bg-[#2F5BFF] text-white shadow-[0_0_0_1px_rgba(47,91,255,0.2)] hover:bg-[#1E3ED8] hover:shadow-[0_0_0_1px_rgba(47,91,255,0.4)] active:scale-[0.98]',
        secondary:
          'border border-[rgba(255,255,255,0.1)] bg-white/5 text-white hover:bg-white/10 active:scale-[0.98]',
        outline:
          'border border-[rgba(255,255,255,0.1)] bg-transparent text-white hover:bg-white/5 active:scale-[0.98]',
        ghost:
          'text-white/80 hover:text-white hover:bg-white/5 active:scale-[0.98]',
        link: 'text-white/80 hover:text-white underline-offset-4 hover:underline',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90 active:scale-[0.98]',
      },
      size: {
        sm: 'h-8 px-3 text-xs [&_svg]:h-4 [&_svg]:w-4',
        md: 'h-10 px-4 text-sm [&_svg]:h-5 [&_svg]:w-5',
        lg: 'h-12 px-5 text-base [&_svg]:h-5 [&_svg]:w-5',
      },
      fullWidth: {
        true: 'w-full',
      },
      icon: {
        true: 'rounded-md',
      },
    },
    compoundVariants: [
      { icon: true, size: 'sm', class: 'h-8 w-8 px-0' },
      { icon: true, size: 'md', class: 'h-10 w-10 px-0' },
      { icon: true, size: 'lg', class: 'h-12 w-12 px-0' },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
