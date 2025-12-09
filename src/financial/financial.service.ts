import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDueDto, CreateTransactionDto } from './dto/financial.dto';

@Injectable()
export class FinancialService {
    constructor(private prisma: PrismaService) { }

    async createDue(organizationId: string, dto: CreateDueDto) {
        return this.prisma.due.create({
            data: {
                organizationId,
                title: dto.title,
                amount: dto.amount,
                deadline: dto.deadline,
            },
        });
    }

    async getDuesStatus(organizationId: string, dueId: string) {
        // Logic: Get all active members, check if they have a transaction for this due (simplified for now as "DUE")
        // In a real app, we'd link transaction to dueId explicitly or via reference code.
        // For now, listing memebers.
        const members = await this.prisma.organizationMember.findMany({
            where: { organizationId, status: 'ACTIVE' },
            include: { user: true },
        });

        // This is a placeholder for complex "who paid what" logic.
        return members.map(m => ({
            member: m.user.fullName,
            status: 'PENDING', // Default
        }));
    }

    async recordTransaction(userId: string, organizationId: string, dto: CreateTransactionDto) {
        return this.prisma.transaction.create({
            data: {
                userId,
                organizationId,
                amount: dto.amount,
                type: dto.type,
                status: 'SUCCESS', // Assume payment gateway webhook updates this, or immediate success for demo
                referenceCode: dto.referenceCode,
            },
        });
    }
}
