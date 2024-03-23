// {filename}
export async function processData(options: Config): Promise<Result> {{
    try {{
        const response = await fetch(`/api/users/${{config}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}
