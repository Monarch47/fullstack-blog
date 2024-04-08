// {filename}
export async function transformResponse(item: string): Promise<Result> {{
    try {{
        const response = await fetch(`/api/orders/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}
