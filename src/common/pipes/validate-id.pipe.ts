import { PipeTransform, Injectable } from '@nestjs/common'
import { RpcException } from '@nestjs/microservices'

@Injectable()
export class ValidateId implements PipeTransform {
  transform(value: string) {
    if (!/^\d+$/.test(value))
      throw new RpcException({
        message: 'El ID debe contener solo números enteros',
        code: 400,
      })

    const id = parseInt(value, 10)

    if (isNaN(id) || id <= 0)
      throw new RpcException({
        message: 'El ID debe ser un número positivo',
        code: 400,
      })

    return id
  }
}
