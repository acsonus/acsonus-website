import React, { useState, useRef, useEffect } from 'react';
import './menu.css';

interface DropdownMenuProps {
    title: string;
    items: string[];
    isVisible: boolean;
    onSelect: (item: string) => void;
}

const Menu: React.FC<DropdownMenuProps> = ({ title, items, isVisible, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const handleClickOutside = (event: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
            setIsOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="horizontal-menu" ref={menuRef}>
            <button className="menu-toggle" onClick={handleToggle}>
                {title}
            </button>
            {isOpen && isVisible && (
                <ul className="menu-items">
                    {items.map((item, index) => (
                        <li key={index} className="menu-item" onClick={() => onSelect(item)}>
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
export default Menu;