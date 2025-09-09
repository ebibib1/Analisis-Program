import connection from "./database"

export async function ambilDataUser() {
    const [name] = await connection.query(
        'select * from data_barang;'
    )

    return name
}