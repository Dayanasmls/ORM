import { Test, TestingModule } from '@nestjs/testing';
import { ProductoxProveedoresService } from './productox-proveedores.service';

describe('ProductoxProveedoresService', () => {
  let service: ProductoxProveedoresService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductoxProveedoresService],
    }).compile();

    service = module.get<ProductoxProveedoresService>(ProductoxProveedoresService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
