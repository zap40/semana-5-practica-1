/* Ubicación: src/App.jsx */
import Dashboard from './components/Dashboard.jsx';
import MetricCard from './components/MetricCard.jsx';

/**
 * App actúa como orquestador (Paso 2).
 * Pasa datos estructurados a los hijos (Paso 3).
 */
function App() {
  return (
    <Dashboard>
      {/* Transmisión de datos mediante props */}
      <MetricCard title="Proyectos IT" value="12 Activos" />
      <MetricCard title="Continuidad de TI" value="99.9%" />
      <MetricCard title="Servidores" value="24 Online" />
    </Dashboard>
  );
}

export default App;