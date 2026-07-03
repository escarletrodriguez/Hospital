import { Schema, model, Document } from "mongoose";

export interface IUsuario extends Document {
  nombres: string;
  ap_paterno: string;
  ap_materno: string;
  ci: string;
  rol: "paciente" | "medico" | "admin";
  password: string;
  email: string;

  // Estos campos los agrega timestamps: true
  createdAt: Date;
  updatedAt: Date;
}

const UsuarioSchema = new Schema<IUsuario>(
  {
    nombres: {
      type: String,
      required: true,
      trim: true,
    },

    ap_paterno: {
      type: String,
      required: true,
      trim: true,
    },

    ap_materno: {
      type: String,
      required: true,
      trim: true,
    },

    ci: {
      type: String,
      required: true,
      unique: true,
    },

    rol: {
      type: String,
      enum: ["paciente", "medico", "admin"],
      required: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default model<IUsuario>("Usuario", UsuarioSchema);