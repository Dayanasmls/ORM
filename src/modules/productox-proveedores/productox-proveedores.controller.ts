import { Controller, Get, Post, Body, Put, Delete, Param } from '@nestjs/common';
import { ProductoxProveedoresService } from './productox-proveedores.service';

@Controller('productox-proveedores')
export class ProductoxProveedoresController {
    constructor(public productoxProveedoresService: ProductoxProveedoresService) { }
    @Get()
    listar() {
        return this.productoxProveedoresService.listarProductoxProveedor()
    }

    @Get(':id')
    buscar(@Param('id') id: string) {
        return this.productoxProveedoresService.buscarProductoxProveedor(Number(id))
    }

    @Post()
    crear(@Body() datos: any) {
        return this.productoxProveedoresService.crearProductoxProveedor(datos)
    }

    @Put(':id')
    actualizar(@Param('id') id: any, @Body() datos: any) {
        return this.productoxProveedoresService.actualizarProductoxProveedor(id, datos)
    }

    @Delete(':id')
    eliminar(@Param('id') id: any) {
        return this.productoxProveedoresService.eliminarProductoxProveedor(id)
    }

    @Get('total')
    Total() {
        return this.productoxProveedoresService.Total();
    }
}
