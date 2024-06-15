// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ButtonProps {{
    data: string;
    onChange?: (config: string) => void;
}}

export default function DataList({{ data, onClick }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(content);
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
