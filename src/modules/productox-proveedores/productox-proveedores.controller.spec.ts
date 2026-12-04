import { Test, TestingModule } from '@nestjs/testing';
import { ProductoxProveedoresController } from './productox-proveedores.controller';

describe('ProductoxProveedoresController', () => {
  let controller: ProductoxProveedoresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductoxProveedoresController],
    }).compile();

    controller = module.get<ProductoxProveedoresController>(ProductoxProveedoresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
