import { Controller, Get, Post, Put, Body, Delete, Param } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('productos')
export class ProductosController {
    constructor(public productosService : ProductosService){}
    @Get()
    listar(){
        return this.productosService.listarProducto()
    }

    @Get(':id')
    buscar(@Param('id') id:string){
        return this.productosService.buscarProducto(Number(id))
    }

    @Post()
    crear(@Body() datos:any){
        return this.productosService.crearProducto(datos)
    }

    @Put(':id')
    actualizar(@Param('id') id:any, @Body() datos:any){
        return this.productosService.actualizarProducto(id, datos)
    }

    @Delete(':id')
    eliminar(@Param('id') id:any){
        return this.productosService.eliminarProducto(id)
    }

}
