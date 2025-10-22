function buscarPokemon() {
  const nombre = document.getElementById("nombrePokemon").value.toLowerCase().trim();
  const resultado = document.getElementById("resultado");

  if (!nombre) {
    resultado.innerHTML = "<p>Escribe el nombre de un Pokémon.</p>";
    return;
  }

  fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Pokémon no encontrado");
      }
      return response.json();
    })
    .then(data => {
      console.log("Datos del Pokémon:", data); 

      const imagen = data.sprites.front_default;
      const tipo = data.types.map(t => t.type.name).join(", ");

      resultado.innerHTML = `
        <h2>${data.name.toUpperCase()}</h2>
        <img src="${imagen}" alt="${data.name}">
        <p><strong>Numero de la pokedex:</strong> ${data.id}</p>
        <p><strong>Tipo:</strong> ${tipo}</p>
        <p><strong>Peso:</strong> ${data.weight / 10} kg</p>
      `;
    })
    .catch(error => {
      resultado.innerHTML = `<p style="color:red;">${error.message}</p>`;
    });
}
