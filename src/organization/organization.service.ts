import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrganizationDto } from './dto/organization.dto';

@Injectable()
export class OrganizationService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, dto: CreateOrganizationDto) {
        // Check if slug exists
        const existing = await this.prisma.organization.findUnique({ where: { slug: dto.slug } });
        if (existing) throw new BadRequestException('Organization slug already taken');

        return this.prisma.$transaction(async (tx) => {
            const org = await tx.organization.create({
                data: {
                    name: dto.name,
                    slug: dto.slug,
                },
            });

            await tx.organizationMember.create({
                data: {
                    userId,
                    organizationId: org.id,
                    role: 'OWNER',
                    status: 'ACTIVE',
                },
            });

            return org;
        });
    }

    async findAllForUser(userId: string) {
        return this.prisma.organizationMember.findMany({
            where: { userId },
            include: { organization: true },
        });
    }
}
