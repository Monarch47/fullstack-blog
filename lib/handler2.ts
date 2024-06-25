// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ModalProps {{
    label: ReactNode;
    onSubmit?: (input: Options) => void;
}}

export default function Button({{ label, onChange }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
