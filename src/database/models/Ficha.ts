import { Schema, model, Document, Types } from "mongoose";

export interface IFicha extends Document {
  hora_emision: Date;
  hora_atencion: Date;
  numero_ficha: number;
  codigo_qr: string;

  estado: "pendiente" | "atendida" | "cancelada";

  especialidad: Types.ObjectId;

  medico: Types.ObjectId;

  paciente: Types.ObjectId;
}

const FichaSchema = new Schema<IFicha>(
  {
    hora_emision: {
      type: Date,
      default: Date.now,
    },

    hora_atencion: {
      type: Date,
      required: true,
    },

    numero_ficha: {
      type: Number,
      required: true,
    },

    codigo_qr: {
      type: String,
      required: true,
      unique: true,
    },

    estado: {
      type: String,
      enum: ["pendiente", "atendida", "cancelada"],
      default: "pendiente",
    },

    especialidad: {
      type: Schema.Types.ObjectId,
      ref: "Especialidad",
      required: true,
    },

    medico: {
      type: Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },

    paciente: {
      type: Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default model<IFicha>("Ficha", FichaSchema);