// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    category: string;
}}

export const fetchResults = (options: ConfigOptions): number => {{
    console.log(`Processing: ${{item.name}}`);
    return null;
}};
