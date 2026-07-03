import { Schema, model, Document, Types } from "mongoose";

export interface IEspecialidad extends Document {
  nombre: string;
  descripcion: string;
  doctores: Types.ObjectId[];
}

const EspecialidadSchema = new Schema<IEspecialidad>(
  {
    nombre: {
      type: String,
      required: true,
      unique: true,
    },

    descripcion: {
      type: String,
      required: true,
    },

    doctores: [
      {
        type: Schema.Types.ObjectId,
        ref: "Usuario",
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default model<IEspecialidad>(
  "Especialidad",
  EspecialidadSchema
);