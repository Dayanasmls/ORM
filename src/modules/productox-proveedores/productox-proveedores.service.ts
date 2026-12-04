import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

@Injectable()
export class ProductoxProveedoresService {
    async listarProductoxProveedor() {
        //select * from productoxProveedores;
        let resultado = await conexion.execute("select * from productoxProveedores")
        return resultado
    }

    async buscarProductoxProveedor(id: number) {
        //select * from productoxProveedores where id=7;
        let resultado = await conexion.execute("select * from productoxProveedores where id=?", [id])
        return resultado
    }

    async crearProductoxProveedor(datos: any) {
        //insert into productoxProveedores (fecha, precioTotal, id_producto, id_proveedor) values ('2026-10-22', 1999000.00, 3, 3);
        let resultado = await conexion.execute("insert into productoxProveedores (fecha, precioTotal, id_producto, id_proveedor) values (?, ? , ?, ?);", [datos.fecha, datos.precioTotal, datos.id_producto, datos.id_proveedor])
        return resultado
    }

    actualizarProductoxProveedor(id: any, datos: any) {
        //update productoxProveedores set fecha ='2026-11-26', precioTotal='950000.00', id_producto='1', id_proveedor='3' where id= 6;
        let resultado = conexion.execute("update productoxProveedores set fecha =?, precioTotal=?, id_producto=?, id_proveedor=? where id= ?", [datos.fecha, datos.precioTotal, datos.id_producto, datos.id_proveedor, id])
        return resultado
    }

    eliminarProductoxProveedor(id: any) {
        //delete from productoxProveedores where id=5;
        let resultado = conexion.execute("delete from productoxProveedores where id=?", [id])
        return resultado
    }

    async Total() {
        //select sum(precioTotal) as total from productoxProveedores;
        let resultado = await conexion.execute("select sum(precioTotal) as total from productoxProveedores");
        return resultado;
    }

}
