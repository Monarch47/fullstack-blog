// {filename}
export async function transformResponse(data: Config): Promise<void> {{
    try {{
        const response = await fetch(`/api/orders/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}
