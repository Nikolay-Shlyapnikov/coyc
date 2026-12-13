import {
  Car,
  Clock,
  Droplets,
  Coins,
  Gift,
  ListChecks,
  MapPin,
  Receipt,
  Scale,
  Sparkles,
  ShieldCheck,
  Shield,
  SprayCan,
  Tag,
  UserCheck,
  Users,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

/**
 * Иконки, на которые ссылается `content.ts` по имени. Набор - lucide-react,
 * как на платформе.
 */
const icons = {
  car: Car,
  clock: Clock,
  droplets: Droplets,
  film: Shield,
  coins: Coins,
  gift: Gift,
  pin: MapPin,
  receipt: Receipt,
  scale: Scale,
  shield: ShieldCheck,
  sparkles: Sparkles,
  spray: SprayCan,
  tag: Tag,
  userCheck: UserCheck,
  list: ListChecks,
  users: Users,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" strokeWidth={1.9} {...props} />;
}
