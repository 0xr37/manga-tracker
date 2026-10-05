exports.Anilist_Fetch = (query, variables) => {
    const response = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
            query: query,
            variables: variables
        })
    })

    if (!response.ok){
        throw new Error(`HTTP Error: ${response.status}`)
    }

    const result = response.json();

    if (result.errors){
        throw new Error(result.errors.map(error => error.message).join(", "))
    }

    return result;
}