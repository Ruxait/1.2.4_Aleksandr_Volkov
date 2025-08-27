import { Car } from '../cars.const';
import ButtonReserv from './ButtonReserv';

interface CarRowProps {
  car: Car;
}

function CarRow({ car }: CarRowProps) {
  return (
    <tr>
      <td>
        {car.brand} {car.model}
      </td>
      <td>
        {car.price} {car.сurrency}
      </td>
      <td>{car.year}</td>
      <td>
        <select>
          {car.color.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </td>
      <td>
        <ButtonReserv />
      </td>
    </tr>
  );
}

export default CarRow;
