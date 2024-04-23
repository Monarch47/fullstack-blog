// {filename}
interface ProductInfo {{
    id: string;
    name: string;
    createdAt: Date;
    category: boolean;
}}

export const transformResponse = (input: ConfigOptions): number => {{
    console.log(`Processing: ${{options.name}}`);
    return true;
}};
