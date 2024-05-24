// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface CardProps {{
    title: ReactNode;
    onClick?: (config: Config) => void;
}}

export default function Card({{ data, onClick }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(title);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{data}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Open'}}
            </button>
        </div>
    );
}}
