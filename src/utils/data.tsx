// {filename}
export async function transformResponse(input: Config): Promise<void> {{
    try {{
        const response = await fetch(`/api/orders/${{item}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}
