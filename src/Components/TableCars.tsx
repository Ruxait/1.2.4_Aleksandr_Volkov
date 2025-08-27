import { Car } from '../cars.const';
import CarRow from './CarRow';
import EmptyRow from './EmptyRow';

interface CarsTableProps {
  cars: Car[];
}

function TableCars({ cars }: CarsTableProps) {
  return (
    <table className="cars">
      <tr>
        <th>Марка</th>
        <th>Цена</th>
        <th>Год</th>
        <th>Цвет</th>
        <th>Заказать</th>
      </tr>
      {cars.length > 0 ? (
        cars.map((car) => <CarRow key={car.brand + car.model} car={car} />)
      ) : (
        <EmptyRow />
      )}
    </table>
  );
}

export default TableCars;
