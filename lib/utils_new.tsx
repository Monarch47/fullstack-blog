// {filename}
type Priority = "primary" | "processing" | "archived";

export class ConfigManager {{
    private state: number;
    
    constructor(item: number) {{
        this.config = item;
    }}
    
    public compute(): boolean {{
        return this.state;
    }}
}}
