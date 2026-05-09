function Registro() {
  return (
    <div className="container">
      <h1>Registro de Máquina</h1>

      <form>
        <input type="text" placeholder="Nombre de máquina" />
        <input type="text" placeholder="Serie" />
        <button>Registrar</button>
      </form>
    </div>
  );
}

export default Registro;