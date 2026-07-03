import { IUsuario } from "../database/models/Usuario";

export default class UsuarioResource {
  private usuario: IUsuario;

  constructor(usuario: IUsuario) {
    this.usuario = usuario;
  }

  item() {
    return {
      id: this.usuario._id,

      nombres: this.usuario.nombres,
      ap_paterno: this.usuario.ap_paterno,
      ap_materno: this.usuario.ap_materno,

      ci: this.usuario.ci,

      email: this.usuario.email,

      rol: this.usuario.rol,

      createdAt: this.usuario.createdAt,
      updatedAt: this.usuario.updatedAt,
    };
  }
}