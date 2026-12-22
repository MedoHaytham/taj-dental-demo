import type { IconName } from "@/data/clinic";

type IconProps = { className?: string };

const base = "h-6 w-6";

export function ToothIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 5.5c-1.4-1.3-3-2-4.4-1.7C5.9 4.2 5 6 5 8.2c0 1.6.5 2.7.9 4.1.3 1.2.4 2.3.6 3.6.2 1.3.5 2.6 1.4 2.6 1 0 1.1-1.6 1.4-3 .2-1.1.6-2 1.7-2s1.5.9 1.7 2c.3 1.4.4 3 1.4 3 .9 0 1.2-1.3 1.4-2.6.2-1.3.3-2.4.6-3.6.4-1.4.9-2.5.9-4.1 0-2.2-.9-4-2.6-4.4-1.4-.3-3 .4-4.4 1.7Z" />
    </svg>
  );
}

export function BracesIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M3 8h18M3 16h18" />
      <rect x="5" y="6" width="4" height="4" rx="1" />
      <rect x="15" y="6" width="4" height="4" rx="1" />
      <rect x="5" y="14" width="4" height="4" rx="1" />
      <rect x="15" y="14" width="4" height="4" rx="1" />
      <path d="M11 7h2M11 15h2" />
    </svg>
  );
}

export function FillingIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4.8c-1.3-1.2-2.8-1.8-4.1-1.5C6.1 3.7 5.2 5.4 5.2 7.4c0 1.4.4 2.4.8 3.7.3 1 .3 2 .5 3.2.2 1.2.5 2.3 1.3 2.3.9 0 1-1.4 1.2-2.7.2-1 .6-1.8 1.5-1.8h3c.9 0 1.3.8 1.5 1.8.2 1.3.3 2.7 1.2 2.7.8 0 1.1-1.1 1.3-2.3.2-1.2.2-2.2.5-3.2.4-1.3.8-2.3.8-3.7 0-2-.9-3.7-2.7-4.1-1.3-.3-2.8.3-4.1 1.5Z" />
      <circle cx="12" cy="9.5" r="1.8" />
    </svg>
  );
}

export function CrownIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 17h14M5 17l-1-8 4.5 3.5L12 6l3.5 6.5L20 9l-1 8" />
    </svg>
  );
}

export function WhiteningIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3v3M12 18v3M4.2 7.5l2.4 1.4M17.4 15.1l2.4 1.4M4.2 16.5l2.4-1.4M17.4 8.9l2.4-1.4" />
      <circle cx="12" cy="12" r="3.4" />
    </svg>
  );
}

export function CleaningIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 14.5 15.5 8" />
      <path d="M7.2 12.7a3.6 3.6 0 0 1 5.1 5.1l-2 2a2 2 0 0 1-2.8 0l-2.3-2.3a2 2 0 0 1 0-2.8Z" />
      <path d="M13.5 5.5 17 9M16 4l3.5 3.5" />
    </svg>
  );
}

export function ImplantIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 5h8l-1.4 4H9.4L8 5Z" />
      <path d="M12 9v10" />
      <path d="M9.6 12h4.8M9.9 15h4.2M10.4 18h3.2" />
    </svg>
  );
}

export function PhoneIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.6 3.8h2.2l1.4 3.6-1.8 1.4a11 11 0 0 0 5.4 5.4l1.4-1.8 3.6 1.4v2.2a2.4 2.4 0 0 1-2.6 2.4A15.6 15.6 0 0 1 4.2 6.4 2.4 2.4 0 0 1 6.6 3.8Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2.5a9.4 9.4 0 0 0-8 14.3L2.5 21.5l4.8-1.5a9.4 9.4 0 1 0 4.74-17.5Zm0 1.7a7.7 7.7 0 1 1-3.95 14.3l-.3-.18-2.8.87.87-2.7-.18-.3A7.7 7.7 0 0 1 12.04 4.2Zm-3.1 3.5c-.2 0-.5.07-.73.35-.24.28-.9.9-.9 2.1 0 1.2.9 2.35 1.02 2.5.13.16 1.75 2.8 4.3 3.8 2.1.83 2.53.67 2.98.62.45-.04 1.45-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.46-.28-.24-.12-1.45-.72-1.67-.8-.23-.08-.4-.12-.56.12-.16.24-.64.8-.78.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.12-.12.28-.32.4-.48.12-.16.16-.28.24-.44.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.4-.55-.41h-.5Z" />
    </svg>
  );
}

export function ClockIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.6V12l3 1.8" />
    </svg>
  );
}

export function PinIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 21s6.3-5.4 6.3-10a6.3 6.3 0 1 0-12.6 0C5.7 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2.3" />
    </svg>
  );
}

export function ArrowIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14 6l-6 6 6 6" />
    </svg>
  );
}

export const serviceIcons: Record<IconName, (p: IconProps) => React.JSX.Element> = {
  tooth: ToothIcon,
  braces: BracesIcon,
  filling: FillingIcon,
  crown: CrownIcon,
  whitening: WhiteningIcon,
  cleaning: CleaningIcon,
  implant: ImplantIcon,
};
