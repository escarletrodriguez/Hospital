import Usuario, { IUsuario } from "../database/models/Usuario";
import bcrypt from "bcrypt";

export default class UsuarioRepository {

  // Obtener usuario por ID
  async getById(id: string) {
    return await Usuario.findById(id);
  }

  // Obtener usuario para login
  async getAuthByCI(ci: string) {
    return await Usuario.findOne({ ci }).select("+password");
  }

  // Comparar contraseña
  async comparePassword(
    plainPassword: string,
    hashedPassword: string
  ) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Crear usuario
  async create(data: Partial<IUsuario>) {

    const hashedPassword = await bcrypt.hash(
      data.password as string,
      10
    );

    return await Usuario.create({
      ...data,
      password: hashedPassword,
    });
  }

}