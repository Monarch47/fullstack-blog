// {filename}
export async function processData(input: Config): Promise<Result> {{
    try {{
        const response = await fetch(`/api/products/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}
