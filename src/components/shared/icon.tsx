import { FaStar } from 'react-icons/fa';
import type { IconBaseProps, IconType } from 'react-icons';
import {
    FiAlertCircle,
    FiArrowLeft,
    FiArrowRight,
    FiArrowUpRight,
    FiAward,
    FiBell,
    FiCamera,
    FiCheck,
    FiCheckCircle,
    FiClock,
    FiEye,
    FiEyeOff,
    FiGrid,
    FiHeart,
    FiList,
    FiLock,
    FiLogOut,
    FiMapPin,
    FiMenu,
    FiPlus,
    FiSearch,
    FiShield,
    FiShoppingBag,
    FiStar,
    FiUserCheck,
    FiUsers,
    FiX,
    FiZap,
} from 'react-icons/fi';

const icons: Record<string, IconType> = {
    search: FiSearch,
    menu: FiMenu,
    close: FiX,
    arrow: FiArrowRight,
    diagonal: FiArrowUpRight,
    shield: FiShield,
    badge: FiAward,
    user: FiUserCheck,
    lock: FiLock,
    eye: FiEye,
    'eye-off': FiEyeOff,
    people: FiUsers,
    heart: FiHeart,
    pin: FiMapPin,
    star: FiStar,
    bell: FiBell,
    sparkle: FiZap,
    camera: FiCamera,
    grid: FiGrid,
    list: FiList,
    bag: FiShoppingBag,
    check: FiCheck,
    'check-circle': FiCheckCircle,
    clock: FiClock,
    logout: FiLogOut,
    back: FiArrowLeft,
    alert: FiAlertCircle,
    plus: FiPlus,
    'star-filled': FaStar,
};

type Props = IconBaseProps & { name: keyof typeof icons };

export function Icon({ name, className = '', ...props }: Props) {
    const IconComponent = icons[name];
    return <IconComponent aria-hidden="true" className={className} {...props} />;
}
