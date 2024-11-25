// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ButtonProps {{
    title: ReactNode;
    onChange?: (config: string) => void;
}}

export default function Button({{ content, onClick }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Select'}}
            </button>
        </div>
    );
}}
