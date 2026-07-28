import { ChatIcon, CubeIcon, LockIcon, PinIcon, SparkleIcon, TruckIcon } from './icons'

/** Lets data files name an icon by string without importing JSX. */
export const ICON_MAP = {
  chat: ChatIcon,
  cube: CubeIcon,
  pin: PinIcon,
  lock: LockIcon,
  truck: TruckIcon,
  sparkle: SparkleIcon,
} as const
