import { renderizarLista } from "../src/dom.js";

describe("renderizarLista", () => {
  it("limpia el contenedor y renderiza los elementos", () => {
    const contenedor = document.createElement("div");
    contenedor.innerHTML = "<p>contenido anterior</p>";

    const lista = renderizarLista(contenedor, ["Comprar pan", "Estudiar"]);

    expect(contenedor.querySelector("p")).toBeNull();
    expect(lista.tagName).toBe("UL");
    expect(lista.className).toBe("lista-tareas");
    expect(Array.from(lista.children, (item) => item.textContent)).toEqual([
      "Comprar pan",
      "Estudiar",
    ]);
    expect(contenedor.firstChild).toBe(lista);
  });
});