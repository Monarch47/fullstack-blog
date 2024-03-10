// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ModalProps {{
    content: string;
    onClick?: (data: string) => void;
}}

export default function Button({{ label, onClick }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Click me'}}
            </button>
        </div>
    );
}}
