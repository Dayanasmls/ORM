import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

@Injectable()
export class ProveedoresService { 
    async listarProveedor(){
            //select * from proveedores;
            let resultado= await conexion.execute("select * from proveedores")
            return resultado
        }
    
        async buscarProveedor(id:number){
            //select * from proveedores where id=2;
            let resultado= await conexion.execute("select * from proveedores where id=?",[id])
            return resultado
        }
    
        async crearProveedor(datos:any){
            //insert into proveedores (nombre, direccion, telefono) values ('Importadora Andina', 'Calle 8 # 12-30, Cali', '3155554433');
            let resultado= await conexion.execute("insert into proveedores (nombre, direccion, telefono) values (?, ?, ?)",[datos.nombre,datos.precio,datos.descripcion])
            return resultado
        }
    
        actualizarProveedor(id:any, datos:any){
            //update proveedores set nombre ='Moda del Cauca', direccion='Carrera 9 # 4-15', telefono='3209876543' where id= 2;
            let resultado= conexion.execute("update proveedores set nombre =?, direccion=?, telefono=? where id= ?",[datos.nombre,datos.precio,datos.descripcion])
            return resultado
        }
        
        eliminarProveedor(id:any){
            //delete from proveedores where id=1;
            let resultado= conexion.execute("delete from proveedores where id=?",[id])
            return resultado
        }
}
