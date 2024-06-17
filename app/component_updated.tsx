// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ButtonProps {{
    data: ReactNode;
    onSubmit?: (input: Options) => void;
}}

export default function Card({{ data, onClick }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(title);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
