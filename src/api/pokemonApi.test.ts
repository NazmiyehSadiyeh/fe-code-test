// Unit tests for the Pokemon API module

import { fetchAllPokemon, Pokemon } from "./pokemonApi"; // import the module to test

// Unit tests for the Pokemon API module
describe("Pokemon API", () => {
  // Mock global fetch
  beforeEach(() => {
    global.fetch = jest.fn();
  });
 // Reset mocks after each test
  afterEach(() => {
    jest.resetAllMocks();
  });

  // Test fetchAllPokemon function
  it("fetchAllPokemon returns a list of Pokémon", async () => {
    // Mock response for the first page
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [
          { name: "pikachu", url: "https://pokeapi.co/api/v2/pokemon/25/" },
        ],
        next: null,
      }),
    });

    const data: Pokemon[] = await fetchAllPokemon();

    expect(data).toHaveLength(1);
    expect(data[0].name).toBe("pikachu");
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  // Test error handling in fetchAllPokemon
  it("fetchAllPokemon throws an error when fetch fails", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      statusText: "Internal Server Error",
    });

    await expect(fetchAllPokemon()).rejects.toThrow(
      /Error fetching data: Internal Server Error/i
    );
  });

  // Test pagination handling in fetchAllPokemon
  it("fetchAllPokemon handles pagination", async () => {
    // Mock responses for two pages
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [{ name: "bulbasaur", url: "url1" }],
          next: "next-url",
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [{ name: "ivysaur", url: "url2" }],
          next: null,
        }),
      });

    const data: Pokemon[] = await fetchAllPokemon();
    
    expect(data).toHaveLength(2);
    expect(data.map((p) => p.name)).toEqual(["bulbasaur", "ivysaur"]);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });
});
