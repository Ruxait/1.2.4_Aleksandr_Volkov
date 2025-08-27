import './App.css';
import { carsList } from './cars.const';
import TableCars from './Components/TableCars';

function App() {
  return (
    <div>
      <TableCars cars={carsList} />
    </div>
  );
}

export default App;
