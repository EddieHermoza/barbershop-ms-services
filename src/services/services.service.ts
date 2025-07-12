import { Injectable, OnModuleInit } from '@nestjs/common'
import { Prisma, PrismaClient } from '@prisma/client'
import { SearchStatusQueryDto } from 'src/common/dto/search-status-query.dto'
import { NotFoundRpcException } from 'src/common/exceptions/not-found.exception'
import { PrismaRpcException } from 'src/common/exceptions/prisma.exception'
import { InternalServerErrorRpcException } from 'src/common/exceptions/internal-error.exception'

import { UpdateServiceDto } from './dto/update-service.dto'
import { CreateServiceDto } from './dto/create-service.dto'

@Injectable()
export class ServicesService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect()
  }
  async create(createServiceDto: CreateServiceDto) {
    const { img, ...rest } = createServiceDto
    try {
      return await this.service.create({
        data: { ...rest, ...(img && img !== 'PENDIENTE' ? { img } : {}) },
      })
    } catch (e) {
      console.warn(e)
      if (e.code) throw new PrismaRpcException(e)

      throw new InternalServerErrorRpcException(`Error al crear el servicio`)
    }
  }

  async findAll({ limit, page, query, status }: SearchStatusQueryDto) {
    const pages = page || 1
    const skip = (pages - 1) * limit

    const where = {
      AND: [
        query
          ? {
              name: { contains: query, mode: Prisma.QueryMode.insensitive },
            }
          : {},
        status !== null && status !== undefined ? { isActive: status } : {},
      ],
      isArchived: false,
    }
    const [data, total] = await Promise.all([
      this.service.findMany({
        where,
        skip: skip,
        take: limit,
      }),
      this.service.count({ where }),
    ])

    const totalPages = Math.ceil(total / limit)

    return { data, total, totalPages }
  }

  async findOne(id: number) {
    const service = await this.service.findUnique({
      where: {
        id,
        isArchived: false,
      },
    })

    if (!service)
      throw new NotFoundRpcException(`El servicio del id ${id} no existe`)

    return service
  }

  async update(id: number, updateServiceDto: UpdateServiceDto) {
    const { img, ...rest } = updateServiceDto
    try {
      const updateService = await this.service.update({
        where: {
          id,
          isArchived: false,
        },
        data: { ...rest, ...(img && img !== 'PENDIENTE' ? { img } : {}) },
      })
      return updateService
    } catch (e) {
      if (e.code) throw new PrismaRpcException(e)

      throw new InternalServerErrorRpcException(
        'Error al actualizar el servicio',
      )
    }
  }

  async remove(id: number) {
    try {
      const archivedService = await this.service.update({
        where: {
          id,
        },
        data: {
          isActive: false,
          isArchived: true,
        },
      })
      if (archivedService)
        return { message: `El servicio con el ID ${id} fue archivado` }
    } catch (e) {
      if (e.code) throw new PrismaRpcException(e)

      throw new InternalServerErrorRpcException('Error al remover el servicio')
    }
  }

  async getAvailableServices() {
    return await this.service.findMany({
      where: {
        isActive: true,
        isArchived: false,
      },
      omit: { isArchived: true },
    })
  }

  async getServicesByIds(ids: number[]) {
    return await this.service.findMany({
      where: {
        id: {
          in: ids,
        },
        isArchived: false,
      },
      omit: { isArchived: true, img: true },
    })
  }

  async getServicesPercentage() {
    const services = await this.service.findMany({
      where: {
        isArchived: false,
      },
      select: {
        isActive: true,
      },
    })

    const total = services.length
    const active = services.filter((s) => s.isActive).length
    const percentage = total > 0 ? Math.round((active / total) * 100) : 0

    return {
      active,
      total,
      percentage,
    }
  }
}
