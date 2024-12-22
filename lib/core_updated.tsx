// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface CardProps {{
    title: ReactNode;
    onClick?: (data: string) => void;
}}

export default function DataList({{ title, onChange }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(title);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Click me'}}
            </button>
        </div>
    );
}}
