import React from "react";
import {carsList} from "../cars.const";

export const CarsList: React.FC = () => {
  return (
    <table style = {{textAlign: "center"}}>
      <thead>
        <tr>
          <th>Марка</th>
          <th>Цена</th>
          <th>Год</th>
          <th>Цвет</th>
          <th>Заказать</th>
        </tr>
      </thead>
      <tbody>
        {carsList.map((car, index) => (
          <tr key = {index}>
            <td style = {{padding: "10px"}}>{car.brand} {car.model}</td>
            <td style = {{padding: "10px"}}>{car.price} {car.сurrency}</td>
            <td style = {{padding: "10px"}}>{car.year}</td>
            <td style = {{padding: "10px"}} >
              <select style = {{width: "100%"}}>
                {car.color.map((c, i) => (
                  <option key = {i}>{c}</option>
                ))}
              </select>
            </td>
            <td style = {{padding: "10px"}}>
              <button disabled = {car.isReserved} 
              style = {{cursor: car.isReserved ? "not-allowed" : "pointer"}}>
                Забронировать
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
