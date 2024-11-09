// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: string;
}}

export const transformResponse = (value: OrderDetails): boolean => {{
    console.log(`Processing: ${{data.name}}`);
    return null;
}};
