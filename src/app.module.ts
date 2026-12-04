import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AccesoModule } from './modules/acceso/acceso.module';
import { RolesModule } from './modules/roles/roles.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { ProductosModule } from './modules/productos/productos.module';
import { ProveedoresModule } from './modules/proveedores/proveedores.module';
import { ProductoxProveedoresModule } from './modules/productox-proveedores/productox-proveedores.module';

@Module({
  imports: [AccesoModule, RolesModule, UsuariosModule, ProductosModule, ProveedoresModule, ProductoxProveedoresModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
