import { Controller } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import { SearchStatusQueryDto } from 'src/common/dto/search-status-query.dto'
import { ValidateId } from 'src/common/pipes/validate-id.pipe'

import { ServicesService } from './services.service'
import { CreateServiceDto } from './dto/create-service.dto'
import { UpdateServiceDto } from './dto/update-service.dto'

@Controller()
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @MessagePattern('create-service')
  create(@Payload() createServiceDto: CreateServiceDto) {
    return this.servicesService.create(createServiceDto)
  }

  @MessagePattern('get-all-services')
  findAll(@Payload() params: SearchStatusQueryDto) {
    return this.servicesService.findAll(params)
  }

  @MessagePattern('get-available-services')
  findAvailable() {
    return this.servicesService.getAvailableServices()
  }

  @MessagePattern('get-service-by-id')
  findOne(@Payload('id', ValidateId) id: number) {
    return this.servicesService.findOne(id)
  }

  @MessagePattern('update-service')
  update(@Payload() updateServiceDto: UpdateServiceDto) {
    return this.servicesService.update(updateServiceDto.id, updateServiceDto)
  }

  @MessagePattern('remove-service')
  remove(@Payload('id', ValidateId) id: number) {
    return this.servicesService.remove(id)
  }

  @MessagePattern('get-services-by-ids')
  getServicesByIds(@Payload('ids') ids: number[]) {
    return this.servicesService.getServicesByIds(ids)
  }

  @MessagePattern('get-services-percentage')
  getServicePercentage() {
    return this.servicesService.getServicesPercentage()
  }
}
