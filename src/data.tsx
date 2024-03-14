// {filename}
export async function transformResponse(item: number): Promise<string> {{
    try {{
        const response = await fetch(`/api/orders/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}
