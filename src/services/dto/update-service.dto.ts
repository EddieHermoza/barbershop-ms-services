import { PartialType } from '@nestjs/mapped-types'
import { IsInt, IsPositive } from 'class-validator'

import { CreateServiceDto } from './create-service.dto'

export class UpdateServiceDto extends PartialType(CreateServiceDto) {
  @IsPositive()
  @IsInt()
  id: number
}
