import React from "react";
import { ambilDataUser } from "../app/lib/query"

export default async function page() {
    const name  = await ambilDataUser();
    console.log(name);
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-sky-200 to-sky-950 p-6">
      <div className="overflow-hidden rounded-2xl shadow-2xl bg-gray-300">
        <table className="table-auto border-collapse w-full">
          <thead className="bg-cyan-950 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Nomer</th>
              <th className="px-6 py-3 text-center">Menu</th>
              <th className="px-6 py-3 text-left">Harga</th>
            </tr>
          </thead>
          <tbody>
            {name.map((row) => (
              <tr key={row.id} className="hover:bg-gray-500 transition">
                <td className="px-6 py-3 text-black text-center">{row.id}</td>
                <td className="px-6 py-3 text-black text-center">{row.nama}</td>
                <td className="px-6 py-3 text-black">{row.harga}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    )
}
