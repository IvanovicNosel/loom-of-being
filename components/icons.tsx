
import React from 'react';
import * as Lucide from 'lucide-react';

interface WorldviewIconProps extends Lucide.LucideProps {
    name?: string;
}

const iconMap: { [key: string]: Lucide.LucideIcon } = {
    'Greek Philosophy': Lucide.Landmark,
    'Buddhism': Lucide.Lotus,
    'Taoism': Lucide.Wind,
    'Christianity': Lucide.Cross,
    'Islam': Lucide.Moon,
    'Judaism': Lucide.Star,
    'Hinduism': Lucide.Om,
    'Stoicism': Lucide.Scale,
    'Theistic Orientation': Lucide.Shield,
    'Non Theistic Orientation': Lucide.Feather,
    'Trans Theistic Orientation': Lucide.Infinity,
    'Default': Lucide.HelpCircle,
};

export const WorldviewIcon: React.FC<WorldviewIconProps> = ({ name, ...props }) => {
    // Attempt to find a partial match
    const iconKey = Object.keys(iconMap).find(key => name?.toLowerCase().includes(key.toLowerCase())) || 'Default';
    const IconComponent = iconMap[iconKey] || iconMap['Default'];
    
    return <IconComponent {...props} />;
};
