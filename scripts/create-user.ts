import "dotenv/config";
import inquirer from "inquirer";
import chalk from "chalk";
import bcrypt from "bcrypt";

import { connectDB } from "../src/database/connection";
import Usuario from "../src/database/models/Usuario";

async function createUser() {
  try {
    await connectDB();

    console.log(chalk.yellow("=== Crear Usuario ==="));

    const answers = await inquirer.prompt([
      {
        type: "input",
        name: "nombres",
        message: "Nombres:",
      },

      {
        type: "input",
        name: "ap_paterno",
        message: "Apellido paterno:",
      },

      {
        type: "input",
        name: "ap_materno",
        message: "Apellido materno:",
      },

      {
        type: "input",
        name: "ci",
        message: "Carnet de identidad:",
      },

      {
        type: "input",
        name: "email",
        message: "Correo electrónico:",
      },

      {
        type: "password",
        name: "password",
        message: "Contraseña:",
        mask: "*",
      },

      {
        type: "list",
        name: "rol",
        message: "Rol:",
        choices: [
          "admin",
          "medico",
          "paciente",
        ],
      },
    ]);

    // Verificar si ya existe el CI
    const existeCI = await Usuario.findOne({
      ci: answers.ci,
    });

    if (existeCI) {
      console.log(
        chalk.red("❌ Ya existe un usuario con ese CI.")
      );
      process.exit(1);
    }

    // Verificar si ya existe el email
    const existeEmail = await Usuario.findOne({
      email: answers.email,
    });

    if (existeEmail) {
      console.log(
        chalk.red("❌ Ya existe un usuario con ese correo.")
      );
      process.exit(1);
    }

    const hashedPassword = await bcrypt.hash(
      answers.password,
      10
    );

    const usuario = await Usuario.create({
      nombres: answers.nombres,
      ap_paterno: answers.ap_paterno,
      ap_materno: answers.ap_materno,
      ci: answers.ci,
      email: answers.email,
      rol: answers.rol,
      password: hashedPassword,
    });

    console.log(
      chalk.green(
        `✅ Usuario creado: ${usuario.nombres}`
      )
    );

    process.exit(0);
  } catch (error) {
    console.error(
      chalk.red("❌ Error creando usuario"),
      error
    );

    process.exit(1);
  }
}

createUser();