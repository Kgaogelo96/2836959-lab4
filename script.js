async function searchCountry(countryName) {
    try {
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}/v3.1/name/{name}?fullText=true`);
        if (!response.ok) throw new Error("Country not found");

        const data = await response.json();
        const country = data[0];

        // Update main country info
        document.getElementById('country-info').innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital?.[0] || "N/A"}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag">
        `;

        const parent = document.getElementById("bordering-countries");
parent.innerHTML = "";

if (!country.borders) {
    parent.innerHTML = "<p>No bordering countries</p>";
    return;
}

for (let i = 0; i < country.borders.length; i++) {

    const response2 = await fetch(`https://restcountries.com/v3.1/alpha/${country.borders[i]}`);
    const data2 = await response2.json();
    const country2 = data2[0];

    const section = document.createElement("section"); 
    section.innerHTML = `
        <h3>${country2.name.common}</h3>
        <img src="${country2.flags.svg}" width="100">
    `;

    parent.appendChild(section);
}

    } catch (error) {
        console.log(error);
        document.getElementById('country-info').innerHTML = 
            "<p>Country not found. Please try again.</p>";
    }
}

document.getElementById('search-btn').addEventListener('click', () => {
    const country = document.getElementById('country-input').value.trim();
    if (country) searchCountry(country);
});