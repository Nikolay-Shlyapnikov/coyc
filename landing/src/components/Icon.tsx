import {
  Car,
  Clock,
  Coins,
  Gift,
  ListChecks,
  MapPin,
  Receipt,
  Scale,
  ShieldCheck,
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
  coins: Coins,
  gift: Gift,
  pin: MapPin,
  receipt: Receipt,
  scale: Scale,
  shield: ShieldCheck,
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
