import { NextResponse } from "next/server"
import { getMongoDb } from "@/lib/mongodb"

// GET - Fechas con asistencia de staff registrada y su cantidad
export async function GET() {
  try {
    const db = await getMongoDb()
    const asistencia = db.collection("asistenciaStaff")

    const agg = await asistencia
      .aggregate([{ $group: { _id: "$fecha", cantidad: { $sum: 1 } } }])
      .toArray()

    const fechas = agg
      .filter((a) => a._id)
      .map((a) => ({ fecha: a._id, cantidad: a.cantidad }))

    return NextResponse.json(fechas)
  } catch (error) {
    console.error("[v0] Error al obtener fechas de asistencia de staff:", error)
    return NextResponse.json(
      { error: "Error al obtener fechas de asistencia de staff: " + error.message },
      { status: 500 },
    )
  }
}
