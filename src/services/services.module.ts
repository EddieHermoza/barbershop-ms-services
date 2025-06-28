import { Module, OnModuleInit } from '@nestjs/common'
import { envs } from 'src/config/envs'

import { ServicesService } from './services.service'
import { ServicesController } from './services.controller'

@Module({
  controllers: [ServicesController],
  providers: [ServicesService],
})
export class ServicesModule implements OnModuleInit {
  onModuleInit() {
    console.warn('Microservice config:', envs)
  }
}
