import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

@Injectable()
export class ProductosService {
    async listarProducto(){
        //select * from productos;
        let resultado= await conexion.execute("select * from productos")
        return resultado
    }

    async buscarProducto(id:number){
        //select * from productos where id=1;
        let resultado= await conexion.execute("select * from productos where id=?",[id])
        return resultado
    }

    async crearProducto(datos:any){
        //insert into productos(nombre, precio, descripcion) values ('Tenis deportivos', 189900.50, 'Tenis blancos con negro');
        let resultado= await conexion.execute("insert into productos(nombre, precio, descripcion) values (?, ?, ?)",[datos.nombre,datos.precio,datos.descripcion])
        return resultado
    }

    actualizarProducto(id:any, datos:any){
        //update productos set nombre ='Gorra negra', precio='35000.00', descripcion='Gorra ajustable color negro' where id= 3;
        let resultado= conexion.execute("update productos set nombre =?, precio=?, descripcion=? where id= ?",[datos.nombre,datos.precio,datos.descripcion])
        return resultado
    }
    
    eliminarProducto(id:any){
        //delete from productos where id=2;
        let resultado= conexion.execute("delete from productos where id=?",[id])
        return resultado
    }


}
