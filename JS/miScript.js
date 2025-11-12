class Convertidor {
  constructor(tasas) {
    this.tasas = tasas;
  }
 
  convertir(cantidad, origen, destino) {
    const tasaOrigen = this.tasas[origen];
    const tasaDestino = this.tasas[destino];
    return (cantidad / tasaOrigen) * tasaDestino;
  }
}
 
const tasas = { MXN: 1, USD: 0.055, EUR: 0.051, JPY: 8.10 };
const miConvertidor = new Convertidor(tasas);
 
document.getElementById("convertir").addEventListener("click", () => {
  const cantidad = parseFloat(document.getElementById("cantidad").value);
  const origen = document.getElementById("monedaOrigen").value;
  const destino = document.getElementById("monedaDestino").value;
  const resultadoDiv = document.getElementById("resultado");
 
  if (isNaN(cantidad) || cantidad <= 0) {
    resultadoDiv.textContent = "Ingresa una cantidad válida.";
    return;
  }
 
  const resultado = miConvertidor.convertir(cantidad, origen, destino);
  resultadoDiv.textContent = `${cantidad.toFixed(2)} ${origen} = ${resultado.toFixed(2)} ${destino}`;
});
 
