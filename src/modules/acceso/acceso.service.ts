import { Injectable } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { conexion } from '../../db/db';

@Injectable()
export class AccesoService {

  async logeo(datos: any) {
    let { email, password } = datos;

    let [respuesta]: any = await conexion.execute(
      'select correo, password from usuarios where correo=?',
      [email]
    );


    let resEncript = await bcrypt.compare(password, respuesta[0].password);

    if (resEncript == true) {
      return {
        mensaje: 'el inicio de sesion fue exitoso '
      };
    } else {
      return {
        mensaje: 'el inicio de sesion fallo,correo o contraseña incorrecta'
      };
    }
  }

  async registro(datos: any) {
    let { nombre, apellido, correo, password } = datos;

    let passwordEncriptada = await bcrypt.hash(password, 10);

    let resultado = await conexion.execute(
      'insert into usuarios(nombre,apellido,correo,password,id_rol) values (?,?,?,?,?)',
      [nombre, apellido, correo, passwordEncriptada, 2]
    );

    return {
      mensaje: 'Usuario registrado correctamente',
      resultado: resultado
    };
  }
}