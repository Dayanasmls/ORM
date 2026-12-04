import { Module } from '@nestjs/common';
import { ProductoxProveedoresController } from './productox-proveedores.controller';
import { ProductoxProveedoresService } from './productox-proveedores.service';

@Module({
  controllers: [ProductoxProveedoresController],
  providers: [ProductoxProveedoresService]
})
export class ProductoxProveedoresModule {}
