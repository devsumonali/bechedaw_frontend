import type { IconBaseProps, IconType } from 'react-icons';
import {
    FiArrowRight,
    FiArrowUpRight,
    FiAward,
    FiBell,
    FiCamera,
    FiEye,
    FiEyeOff,
    FiGrid,
    FiHeart,
    FiList,
    FiLock,
    FiMapPin,
    FiMenu,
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
};

type Props = IconBaseProps & { name: keyof typeof icons };

export function Icon({ name, className = '', ...props }: Props) {
    const IconComponent = icons[name];
    return <IconComponent aria-hidden="true" className={className} {...props} />;
}
